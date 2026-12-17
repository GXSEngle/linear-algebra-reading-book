import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock3,
  Pause,
  Play,
  RotateCcw,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import { MatrixEditor } from '@/components/interactive/MatrixEditor';
import { fmt, zeros } from '@/lib/math';
import {
  evaluateExpression,
  gradeExpression,
  numbersMatch,
  parseNumericAnswer,
} from '@/lib/grading';
import type {
  ExamChoiceQuestion,
  ExamComprehensiveQuestion,
  ExamField,
  ExamFillQuestion,
  ExamPart,
  ExamQuestion,
  TimedExamData,
} from './types';
import './timed-exam.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

type ExamStatus = 'idle' | 'running' | 'paused' | 'submitted';
type FieldAnswer = string | string[] | number[][];

interface FieldOutcome {
  earned: number;
  max: number;
  allCorrect: boolean;
  answered: boolean;
  answerNode: ReactNode;
  note?: string;
}

interface QuestionOutcome {
  autoEarned: number;
  autoMax: number;
  selfEarned: number;
  selfMax: number;
  totalEarned: number;
  totalMax: number;
  fields: FieldOutcome[];
  choiceCorrect?: boolean;
  answered: boolean;
}

function answerKey(questionId: string, fieldId: string): string {
  return `${questionId}::${fieldId}`;
}

function fmtScore(value: number): string {
  if (Math.abs(value - Math.round(value)) < 1e-9) return String(Math.round(value));
  return value.toFixed(1).replace(/\.0$/, '');
}

function fmtTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function StaticMatrix({ value }: { value: number[][] }) {
  return (
    <span className="matrix-static" role="img" aria-label="矩阵">
      <span className="matrix-bracket" aria-hidden="true" />
      <span
        className="matrix-static-grid"
        style={{ gridTemplateColumns: `repeat(${value[0]?.length ?? 1}, auto)` }}
      >
        {value.flatMap((row, i) =>
          row.map((cell, j) => (
            <span key={`${i}-${j}`} className="matrix-static-cell">
              {fmt(cell, 6)}
            </span>
          )),
        )}
      </span>
      <span className="matrix-bracket matrix-bracket--right" aria-hidden="true" />
    </span>
  );
}

function fieldExpectedNode(field: ExamField): ReactNode {
  if (field.answerText !== undefined) return field.answerText;
  switch (field.kind) {
    case 'matrix':
      return <StaticMatrix value={field.answer} />;
    case 'numeric':
      return <strong>{fmt(field.answer, 6)}</strong>;
    case 'expression':
      return <code className="answer-code">{field.expected}</code>;
    case 'multiNumeric':
      return (
        <span className="te-multi-answer">
          {field.blanks.map((blank, index) => (
            <span key={index} className="te-multi-answer-item">
              {field.blanks.length > 1 ? <span className="te-blank-no">第 {index + 1} 空</span> : null}
              {blank.prefix}
              <strong>{blank.answerText ?? fmt(blank.answer, 6)}</strong>
              {blank.suffix}
            </span>
          ))}
        </span>
      );
    default:
      return null;
  }
}

export function gradeField(
  field: ExamField,
  raw: FieldAnswer | undefined,
  touched: boolean,
): FieldOutcome {
  const max = field.points;
  if (field.kind === 'matrix') {
    const value = (raw as number[][] | undefined) ?? zeros(field.rows, field.cols);
    const hasValue =
      touched || value.some((row) => row.some((cell) => Math.abs(cell) > 1e-12));
    const tolerance = field.tolerance ?? 1e-6;
    const allCorrect =
      value.length === field.answer.length &&
      value.every(
        (row, i) =>
          row.length === field.answer[i].length &&
          row.every((cell, j) => numbersMatch(cell, field.answer[i][j], tolerance)),
      );
    return {
      earned: allCorrect ? max : 0,
      max,
      allCorrect,
      answered: hasValue,
      answerNode: fieldExpectedNode(field),
      note: hasValue ? undefined : '未作答',
    };
  }
  if (field.kind === 'numeric') {
    const text = typeof raw === 'string' ? raw.trim() : '';
    if (!text) {
      return {
        earned: 0,
        max,
        allCorrect: false,
        answered: false,
        answerNode: fieldExpectedNode(field),
        note: '未作答',
      };
    }
    const parsed = parseNumericAnswer(text);
    const correct =
      parsed.ok &&
      parsed.value !== undefined &&
      numbersMatch(parsed.value, field.answer, field.tolerance ?? 1e-6);
    return {
      earned: correct ? max : 0,
      max,
      allCorrect: correct,
      answered: true,
      answerNode: fieldExpectedNode(field),
    };
  }
  if (field.kind === 'expression') {
    const text = typeof raw === 'string' ? raw.trim() : '';
    if (!text) {
      return {
        earned: 0,
        max,
        allCorrect: false,
        answered: false,
        answerNode: fieldExpectedNode(field),
        note: '未作答',
      };
    }
    const parsed = evaluateExpression(text, 1);
    const correct = parsed.ok && gradeExpression(text, field.expected).correct;
    return {
      earned: correct ? max : 0,
      max,
      allCorrect: correct,
      answered: true,
      answerNode: fieldExpectedNode(field),
    };
  }
  // multiNumeric: partial credit per blank.
  const values = Array.isArray(raw) ? (raw as string[]) : field.blanks.map(() => '');
  let correctBlanks = 0;
  let answeredBlanks = 0;
  values.forEach((text, index) => {
    if (String(text ?? '').trim()) answeredBlanks += 1;
    const parsed = parseNumericAnswer(String(text ?? ''));
    if (
      parsed.ok &&
      parsed.value !== undefined &&
      numbersMatch(parsed.value, field.blanks[index].answer, field.tolerance ?? 1e-6)
    ) {
      correctBlanks += 1;
    }
  });
  const answered = answeredBlanks === field.blanks.length && field.blanks.length > 0;
  const earned = field.blanks.length === 0 ? 0 : (max * correctBlanks) / field.blanks.length;
  const allCorrect = correctBlanks === field.blanks.length && field.blanks.length > 0;
  return {
    earned,
    max,
    allCorrect,
    answered,
    answerNode: fieldExpectedNode(field),
    note:
      field.blanks.length > 1
        ? `答对 ${correctBlanks} / ${field.blanks.length} 空`
        : undefined,
  };
}

function initialFieldAnswer(field: ExamField): FieldAnswer {
  if (field.kind === 'matrix') return zeros(field.rows, field.cols);
  if (field.kind === 'multiNumeric') return field.blanks.map(() => '');
  return '';
}

interface ExamDraft {
  status: ExamStatus;
  remaining: number;
  deadline: number;
  usedSeconds: number;
  choiceAnswers: Record<string, number>;
  fieldAnswers: Record<string, FieldAnswer>;
  touchedFields: string[];
  selfScores: Record<string, number>;
  notes: Record<string, string>;
  marked: Record<string, boolean>;
}

export function TimedExam({ data, storageKey }: { data: TimedExamData; storageKey?: string }) {
  const [draft] = useState<Partial<ExamDraft>>(() => {
    if (!storageKey) return {};
    try { return JSON.parse(localStorage.getItem(storageKey) ?? '{}') ?? {}; }
    catch { return {}; }
  });
  const duration = data.durationMinutes * 60;
  const totalQuestions = useMemo(
    () => data.parts.reduce((sum, part) => sum + part.questions.length, 0),
    [data.parts],
  );

  const [status, setStatus] = useState<ExamStatus>(draft.status ?? 'idle');
  const [remaining, setRemaining] = useState(draft.remaining ?? duration);
  const [usedSeconds, setUsedSeconds] = useState(draft.usedSeconds ?? 0);
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, number>>(draft.choiceAnswers ?? {});
  const [fieldAnswers, setFieldAnswers] = useState<Record<string, FieldAnswer>>(draft.fieldAnswers ?? {});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(() => new Set(draft.touchedFields));
  const [selfScores, setSelfScores] = useState<Record<string, number>>(draft.selfScores ?? {});
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [notes,setNotes] = useState(draft.notes ?? {});
  const [marked,setMarked] = useState(draft.marked ?? {});
  const [deadline,setDeadline] = useState(draft.deadline ?? 0);

  useEffect(() => {
    if (!storageKey) return;
    try {
      const snapshot: ExamDraft = { status,remaining,deadline,usedSeconds,choiceAnswers,fieldAnswers,
        touchedFields:[...touchedFields],selfScores,notes,marked };
      localStorage.setItem(storageKey, JSON.stringify(snapshot));
    } catch { /* local storage may be unavailable */ }
  }, [storageKey,status,remaining,deadline,usedSeconds,choiceAnswers,fieldAnswers,touchedFields,selfScores,notes,marked]);

  const submitted = status === 'submitted';

  useEffect(() => {
    if (status !== 'running') return undefined;
    if (storageKey && !deadline) { setDeadline(Date.now() + remaining * 1000); return; }
    const tick = () => setRemaining(previous => Math.max(0, storageKey ?
      Math.ceil((deadline - Date.now()) / 1000) : previous - 1));
    if (storageKey) tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [status,storageKey,deadline]);

  useEffect(() => {
    if (status === 'running' && remaining === 0) {
      setUsedSeconds(duration);
      setStatus('submitted');
      setConfirmOpen(false);
    }
  }, [remaining, status, duration]);

  useEffect(() => {
    if (!confirmOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setConfirmOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmOpen]);

  const ensureRunning = () => {
    setStatus((previous) => (previous === 'idle' ? 'running' : previous));
  };

  const markTouched = (key: string) => {
    setTouchedFields((previous) => {
      if (previous.has(key)) return previous;
      const next = new Set(previous);
      next.add(key);
      return next;
    });
  };

  const rawFieldAnswer = (questionId: string, field: ExamField): FieldAnswer | undefined =>
    fieldAnswers[answerKey(questionId, field.id)];

  const fieldTouched = (questionId: string, field: ExamField): boolean =>
    touchedFields.has(answerKey(questionId, field.id));

  const setFieldAnswer = (
    questionId: string,
    field: ExamField,
    value: FieldAnswer,
    touch = true,
  ) => {
    ensureRunning();
    const key = answerKey(questionId, field.id);
    setFieldAnswers((previous) => ({ ...previous, [key]: value }));
    if (touch) markTouched(key);
  };

  const selectChoice = (questionId: string, index: number) => {
    if (submitted) return;
    ensureRunning();
    setChoiceAnswers((previous) => ({ ...previous, [questionId]: index }));
  };

  const outcomeOf = (question: ExamQuestion): QuestionOutcome => {
    if (question.type === 'choice') {
      const selected = choiceAnswers[question.id];
      const correct = selected === question.correct;
      return {
        autoEarned: correct ? question.points : 0,
        autoMax: question.points,
        selfEarned: 0,
        selfMax: 0,
        totalEarned: correct ? question.points : 0,
        totalMax: question.points,
        fields: [],
        choiceCorrect: correct,
        answered: selected !== undefined,
      };
    }
    const outcomes = question.fields.map((field) =>
      gradeField(field, rawFieldAnswer(question.id, field), fieldTouched(question.id, field)),
    );
    const autoEarned = outcomes.reduce((sum, item) => sum + item.earned, 0);
    const autoMax = outcomes.reduce((sum, item) => sum + item.max, 0);
    const selfMax = question.type === 'comprehensive' ? question.selfPoints : 0;
    const selfEarned = question.type === 'comprehensive' ? selfScores[question.id] ?? 0 : 0;
    return {
      autoEarned,
      autoMax,
      selfEarned,
      selfMax,
      totalEarned: autoEarned + selfEarned,
      totalMax: autoMax + selfMax,
      fields: outcomes,
      answered: outcomes.length > 0 ? outcomes.every((item) => item.answered) : !storageKey || Boolean(notes[question.id]?.trim()),
    };
  };

  const allOutcomes = useMemo(
    () =>
      data.parts.map((part) => ({
        part,
        questions: part.questions.map((question) => ({ question, outcome: outcomeOf(question) })),
      })),
    // outcomeOf depends on the answer state below; listing the state keeps the memo honest.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data.parts, choiceAnswers, fieldAnswers, touchedFields, selfScores, notes],
  );

  const autoEarned = allOutcomes.reduce(
    (sum, part) => sum + part.questions.reduce((s, item) => s + item.outcome.autoEarned, 0),
    0,
  );
  const autoMax = allOutcomes.reduce(
    (sum, part) => sum + part.questions.reduce((s, item) => s + item.outcome.autoMax, 0),
    0,
  );
  const selfEarned = allOutcomes.reduce(
    (sum, part) => sum + part.questions.reduce((s, item) => s + item.outcome.selfEarned, 0),
    0,
  );
  const selfMax = allOutcomes.reduce(
    (sum, part) => sum + part.questions.reduce((s, item) => s + item.outcome.selfMax, 0),
    0,
  );
  const totalEarned = autoEarned + selfEarned;
  const totalMax = autoMax + selfMax;
  const answeredQuestions = allOutcomes.reduce(
    (sum, part) => sum + part.questions.filter((item) => item.outcome.answered).length,
    0,
  );
  const unanswered = totalQuestions - answeredQuestions;

  const submitNow = () => {
    if (submitted) return;
    setUsedSeconds(status === 'idle' ? 0 : duration - remaining);
    setStatus('submitted');
    setConfirmOpen(false);
  };

  const handleSubmitClick = () => {
    if (submitted) return;
    if (storageKey || unanswered > 0) {
      setConfirmOpen(true);
      return;
    }
    submitNow();
  };

  const resetExam = () => {
    setStatus('idle');
    setDeadline(0);
    setNotes({});
    setMarked({});
    setRemaining(duration);
    setUsedSeconds(0);
    setChoiceAnswers({});
    setFieldAnswers({});
    setTouchedFields(new Set());
    setSelfScores({});
    setConfirmOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const choiceSelected = (question: ExamChoiceQuestion, index: number) =>
    choiceAnswers[question.id] === index;

  const renderField = (question: ExamQuestion, field: ExamField, fieldIndex: number) => {
    const key = answerKey(question.id, field.id);
    const outcome = gradeField(field, rawFieldAnswer(question.id, field), fieldTouched(question.id, field));
    const inputId = `te-${question.id}-${field.id}`;
    const labelNode = field.label ?? '你的答案';
    let control: ReactNode;
    if (field.kind === 'matrix') {
      const matrixValue = (fieldAnswers[key] as number[][] | undefined) ?? zeros(field.rows, field.cols);
      control = submitted ? (
        <div className="te-static-answer">
          <span className="te-your-label">你的答案</span>
          <StaticMatrix value={matrixValue} />
        </div>
      ) : (
        <div className="te-matrix-answer">
          <span className="te-your-label">在格子里填写答案</span>
          <MatrixEditor
            value={matrixValue}
            onChange={(next) => setFieldAnswer(question.id, field, next)}
            ariaLabel={`${labelNode}（${field.rows} 行 ${field.cols} 列矩阵）`}
            compact
          />
        </div>
      );
    } else if (field.kind === 'multiNumeric') {
      const values = (fieldAnswers[key] as string[] | undefined) ?? field.blanks.map(() => '');
      control = (
        <div className="te-blank-list">
          {field.blanks.map((blank, index) => (
            <div key={index} className="te-blank-row">
              {field.blanks.length > 1 ? (
                <span className="te-blank-label">第 {index + 1} 空</span>
              ) : null}
              <span className="answer-input-wrap">
                {blank.prefix ? <span className="answer-affix">{blank.prefix}</span> : null}
                <input
                  id={`${inputId}-${index}`}
                  className="answer-input te-blank-input"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  spellCheck={false}
                  aria-label={`${typeof labelNode === 'string' ? labelNode : '你的答案'} 第 ${index + 1} 空`}
                  placeholder={blank.placeholder ?? field.placeholder ?? '整数、小数或分数'}
                  value={values[index] ?? ''}
                  disabled={submitted}
                  onChange={(event) => {
                    const next = field.blanks.map((_, i) =>
                      i === index ? event.target.value : values[i] ?? '',
                    );
                    setFieldAnswer(question.id, field, next);
                  }}
                />
                {blank.suffix ? <span className="answer-affix">{blank.suffix}</span> : null}
              </span>
            </div>
          ))}
        </div>
      );
    } else {
      const value = (fieldAnswers[key] as string | undefined) ?? '';
      control = (
        <div className="answer-input-wrap">
          {field.prefix ? <span className="answer-affix">{field.prefix}</span> : null}
          <input
            id={inputId}
            className={`answer-input${field.kind === 'expression' ? ' answer-input--expression' : ''}`}
            type="text"
            inputMode={field.kind === 'numeric' ? 'decimal' : 'text'}
            autoComplete="off"
            spellCheck={false}
            aria-label={typeof labelNode === 'string' ? labelNode : `第 ${fieldIndex + 1} 空`}
            placeholder={
              field.placeholder ??
              (field.kind === 'expression' ? '例如 n(n-1)/2' : '整数、小数或分数')
            }
            value={value}
            disabled={submitted}
            onChange={(event) => setFieldAnswer(question.id, field, event.target.value)}
          />
          {field.suffix ? <span className="answer-affix">{field.suffix}</span> : null}
        </div>
      );
    }

    return (
      <div className="te-field" key={field.id}>
        <div className="te-field-head">
          <label
            className="answer-label te-field-label"
            htmlFor={field.kind === 'matrix' || field.kind === 'multiNumeric' ? undefined : inputId}
          >
            {labelNode}
          </label>
          <span className="te-field-points">{fmtScore(field.points)} 分</span>
        </div>
        <div className={`te-field-control${submitted ? ' is-locked' : ''}`}>
          {field.kind !== 'matrix' && field.kind !== 'multiNumeric' && submitted ? (
            <div className="te-static-answer">
              <span className="te-your-label">你的答案</span>
              <span className="te-your-value">
                {String(fieldAnswers[key] ?? '').trim() ? String(fieldAnswers[key]) : '（未作答）'}
              </span>
            </div>
          ) : (
            control
          )}
        </div>
        {field.hint ? <p className="answer-hint">{field.hint}</p> : null}
        {submitted ? (
          <div className={`te-field-result${outcome.allCorrect ? ' is-correct' : outcome.earned > 0 ? ' is-partial' : ' is-wrong'}`}>
            <span className="te-field-result-icon" aria-hidden="true">
              {outcome.allCorrect ? <Check size={15} /> : outcome.earned > 0 ? <AlertCircle size={15} /> : <X size={15} />}
            </span>
            <div className="te-field-result-body">
              <span className="te-field-result-line">
                {outcome.allCorrect
                  ? `正确，+${fmtScore(outcome.earned)} 分`
                  : outcome.earned > 0
                    ? `部分正确，+${fmtScore(outcome.earned)} / ${fmtScore(outcome.max)} 分`
                    : outcome.answered
                      ? `错误，0 / ${fmtScore(outcome.max)} 分`
                      : `未作答，0 / ${fmtScore(outcome.max)} 分`}
                {outcome.note && !outcome.allCorrect ? `（${outcome.note}）` : ''}
              </span>
              <span className="te-field-expected">
                参考答案：{outcome.answerNode}
              </span>
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  const renderChoiceOptions = (question: ExamChoiceQuestion) => (
    <div className="option-list te-options" role="radiogroup" aria-label={`第 ${question.id} 题选项`}>
      {question.options.map((option, index) => {
        const selected = choiceSelected(question, index);
        const isCorrectOption = submitted && index === question.correct;
        const isWrongOption = submitted && selected && index !== question.correct;
        return (
          <button
            key={index}
            type="button"
            role="radio"
            aria-checked={selected}
            className={`option-item${selected ? ' is-selected' : ''}${
              isCorrectOption ? ' is-correct' : ''
            }${isWrongOption ? ' is-wrong' : ''}`}
            onClick={() => selectChoice(question.id, index)}
            disabled={submitted}
          >
            <span className="option-letter">{LETTERS[index]}</span>
            <div className="option-content">{option}</div>
            {isCorrectOption ? <Check className="option-mark" size={17} aria-hidden="true" /> : null}
            {isWrongOption ? <X className="option-mark" size={17} aria-hidden="true" /> : null}
          </button>
        );
      })}
    </div>
  );

  const questionStatus = (question: ExamQuestion, outcome: QuestionOutcome) => {
    if (!submitted) return null;
    if (question.type === 'choice') {
      if (outcome.choiceCorrect) {
        return (
          <span className="te-qstatus is-correct">
            <CheckCircle2 size={14} aria-hidden="true" /> 正确 +{fmtScore(question.points)}
          </span>
        );
      }
      return (
        <span className="te-qstatus is-wrong">
          <XCircle size={14} aria-hidden="true" /> 错误 0/{fmtScore(question.points)}
        </span>
      );
    }
    if (question.type === 'comprehensive') {
      return (
        <span className="te-qstatus is-partial">
          <AlertCircle size={14} aria-hidden="true" /> 自动 {fmtScore(outcome.autoEarned)}/{fmtScore(outcome.autoMax)}
          {selfScores[question.id] !== undefined
            ? ` · 自评 ${selfScores[question.id]}/${question.selfPoints}`
            : ' · 自评待填'}
        </span>
      );
    }
    if (outcome.autoEarned >= outcome.autoMax) {
      return (
        <span className="te-qstatus is-correct">
          <CheckCircle2 size={14} aria-hidden="true" /> 正确 +{fmtScore(outcome.autoEarned)}
        </span>
      );
    }
    if (outcome.autoEarned > 0) {
      return (
        <span className="te-qstatus is-partial">
          <AlertCircle size={14} aria-hidden="true" /> 部分 {fmtScore(outcome.autoEarned)}/{fmtScore(outcome.autoMax)}
        </span>
      );
    }
    return (
      <span className="te-qstatus is-wrong">
        <XCircle size={14} aria-hidden="true" /> 错误 0/{fmtScore(outcome.autoMax)}
      </span>
    );
  };

  const renderFeedback = (question: ExamQuestion, outcome: QuestionOutcome) => {
    if (!submitted) return null;
    if (question.type === 'choice') {
      return (
        <div className="te-feedback">
          <div className="te-feedback-head">
            <span className="te-feedback-label">解析与答案</span>
          </div>
          <p className="te-feedback-answer">
            正确答案：<strong>{LETTERS[question.correct]}</strong>
            {choiceAnswers[question.id] !== undefined && !outcome.choiceCorrect ? (
              <span className="te-wrong-pick">（你选了 {LETTERS[choiceAnswers[question.id]]}）</span>
            ) : null}
          </p>
          <div className="te-feedback-body">{question.explanation}</div>
          {question.pitfall ? (
            <div className="te-pitfall">
              <span className="te-pitfall-label">易错提醒</span>
              <div>{question.pitfall}</div>
            </div>
          ) : null}
        </div>
      );
    }
    if (question.type === 'fill') {
      return (
        <div className="te-feedback">
          <div className="te-feedback-head">
            <span className="te-feedback-label">解析与关键步骤</span>
          </div>
          <div className="te-feedback-body">{question.explanation}</div>
          {question.pitfall ? (
            <div className="te-pitfall">
              <span className="te-pitfall-label">易错提醒</span>
              <div>{question.pitfall}</div>
            </div>
          ) : null}
        </div>
      );
    }
    if (question.type === 'calc') {
      return (
        <div className="te-feedback">
          <div className="te-feedback-head">
            <span className="te-feedback-label">参考答案与关键步骤</span>
          </div>
          <div className="te-reference-answer">
            <span className="te-reference-label">答案</span>
            <div>{question.answer}</div>
          </div>
          <div className="te-feedback-body">{question.steps}</div>
          {question.pitfall ? (
            <div className="te-pitfall">
              <span className="te-pitfall-label">易错提醒</span>
              <div>{question.pitfall}</div>
            </div>
          ) : null}
        </div>
      );
    }
    return (
      <div className="te-feedback">
        <div className="te-feedback-head">
          <span className="te-feedback-label">参考答案、步骤与评分要点</span>
        </div>
        <div className="te-reference-answer">
          <span className="te-reference-label">答案</span>
          <div>{question.answer}</div>
        </div>
        <div className="te-feedback-body">{question.steps}</div>
        <div className="te-rubric">
          <span className="te-rubric-label">评分要点（步骤分 {question.selfPoints} 分）</span>
          <ul>
            {question.rubric.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        {question.pitfall ? (
          <div className="te-pitfall">
            <span className="te-pitfall-label">易错提醒</span>
            <div>{question.pitfall}</div>
          </div>
        ) : null}
        <div className="te-selfscore">
          <div className="te-selfscore-head">
            <span>步骤分自评</span>
            <strong>
              {selfScores[question.id] ?? 0} / {question.selfPoints}
            </strong>
          </div>
          <p>
            对照上面的评分要点，给自己步骤分（0–{question.selfPoints} 分）。
            {selfScores[question.id] === undefined ? ' 尚待自评。' : ''}
          </p>
          <div className="te-self-btns" role="group" aria-label="步骤分自评">
            {Array.from({ length: question.selfPoints + 1 }, (_, score) => {
              const active = selfScores[question.id] === score;
              return (
                <button
                  key={score}
                  type="button"
                  className={`te-self-btn${active ? ' is-selected' : ''}`}
                  aria-pressed={active}
                  onClick={() =>
                    setSelfScores((previous) => ({ ...previous, [question.id]: score }))
                  }
                >
                  {score}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderQuestion = (
    part: ExamPart,
    question: ExamQuestion,
    index: number,
  ) => {
    const outcome = outcomeOf(question);
    const questionNumber = index + 1;
    return (
      <article
        key={question.id}
        id={`te-${question.id}`}
        className={`te-question${submitted ? ' is-submitted' : ''}`}
        aria-labelledby={`te-title-${question.id}`}
      >
        <header className="te-qhead">
          <h3 className="te-qno" id={`te-title-${question.id}`}>
            第 {questionNumber} 题
          </h3>
          <div className="te-qmeta">
            {question.topic ? <span className="te-qtopic">{question.topic}</span> : null}
            {question.difficulty ? (
              <span className={`te-qtag te-qtag--${question.difficulty === '基础' ? 'basic' : question.difficulty === '提高' ? 'medium' : 'hard'}`}>
                {question.difficulty}
              </span>
            ) : null}
            <span className="te-qpoints">{fmtScore(question.points)} 分</span>
          </div>
          {questionStatus(question, outcome)}
        </header>
        <div className="te-prompt">{question.prompt}</div>

        {question.type === 'choice' ? renderChoiceOptions(question) : null}

        {question.type !== 'choice'
          ? question.fields.map((field, fieldIndex) => renderField(question, field, fieldIndex))
          : null}

        {submitted && question.type === 'comprehensive' ? (
          <p className="te-comp-note">
            本题 {question.points} 分 = 最终结果自动判分 {fmtScore(outcome.autoMax)} 分 + 步骤分自评 {question.selfPoints} 分。
          </p>
        ) : null}

        {storageKey && question.type === 'comprehensive' && <label>
          解题草稿
          <textarea value={notes[question.id] ?? ''} readOnly={submitted} onChange={e => {
            ensureRunning();
            setNotes(previous => ({...previous,[question.id]:e.target.value}));
          }}/>
        </label>}
        {storageKey && !submitted && <label><input type="checkbox" checked={!!marked[question.id]}
          onChange={e => setMarked(previous => ({...previous,[question.id]: e.target.checked}))}/> 待检查</label>}
        {renderFeedback(question, outcome)}
      </article>
    );
  };

  const partMax = (part: ExamPart) =>
    part.questions.reduce((sum, question) => {
      if (question.type === 'choice') return sum + question.points;
      const auto = question.fields.reduce((s, field) => s + field.points, 0);
      return sum + auto + (question.type === 'comprehensive' ? question.selfPoints : 0);
    }, 0);

  const partEarned = (part: ExamPart) =>
    part.questions.reduce((sum, question) => sum + outcomeOf(question).totalEarned, 0);

  return (
    <div className="te-shell">
      <div className="te-bar no-print">
        <div className="te-bar-main">
          <div className="te-bar-title">
            <span className="te-bar-kicker">{data.kicker ?? 'Timed test'}</span>
            <span className="te-bar-name">{data.title}</span>
          </div>
          <div className={`te-timer${status === 'running' && remaining <= 600 ? ' is-warn' : ''}${remaining === 0 ? ' is-over' : ''}`} role="timer" aria-label="考试剩余时间">
            <Clock3 size={16} aria-hidden="true" />
            {submitted ? (
              <span>用时 {fmtTime(usedSeconds)}</span>
            ) : (
              <span>{fmtTime(remaining)}</span>
            )}
            <span className="te-timer-state">
              {submitted
                ? '已交卷'
                : status === 'idle'
                  ? '未开始'
                  : status === 'paused'
                    ? '已暂停'
                    : '计时中'}
            </span>
          </div>
        </div>
        <div className="te-bar-actions">
          {!submitted ? (
            <>
              {status === 'idle' ? (
                <button type="button" className="te-btn te-btn--primary" onClick={() => setStatus('running')}>
                  <Play size={15} aria-hidden="true" /> 开始计时
                </button>
              ) : null}
              {status === 'running' ? (
                <button type="button" className="te-btn te-btn--ghost" hidden={Boolean(storageKey)} onClick={() => setStatus('paused')}>
                  <Pause size={15} aria-hidden="true" /> 暂停
                </button>
              ) : null}
              {status === 'paused' ? (
                <button type="button" className="te-btn te-btn--primary" onClick={() => setStatus('running')}>
                  <Play size={15} aria-hidden="true" /> 继续
                </button>
              ) : null}
              <span className="te-answered">
                已答 {answeredQuestions}/{totalQuestions}
              </span>
              <button type="button" className="te-btn te-btn--submit" onClick={handleSubmitClick}>
                <Send size={15} aria-hidden="true" /> 交卷
              </button>
            </>
          ) : (
            <>
              <span className="te-answered">
                自动 {fmtScore(autoEarned)}/{fmtScore(autoMax)} · 自评 {fmtScore(selfEarned)}/{fmtScore(selfMax)}
              </span>
              <button type="button" className="te-btn te-btn--ghost" onClick={resetExam}>
                <RotateCcw size={15} aria-hidden="true" /> 重新开始
              </button>
            </>
          )}
        </div>
      </div>

      <div className="te-note no-print">
        {submitted
          ? '已交卷：下方显示自动判分、综合题自评与全部解析。综合题的步骤分请对照评分要点自行评估。'
          : status === 'idle'
            ? '点击「开始计时」或直接作答（首次作答会自动开始计时）；时间到会自动交卷。建议先浏览全卷并分配时间。'
            : '计时中。交卷前不显示答案与解析；时间到会自动交卷。'}
      </div>

      {submitted ? (
        <section className="te-summary" aria-live="polite" aria-label="成绩反馈">
          <div className="te-summary-main">
            <div>
              <span className="te-summary-kicker">成绩反馈</span>
              <div className="te-total">
                {fmtScore(totalEarned)}
                <span> / {fmtScore(totalMax)}</span>
              </div>
              <p className="te-summary-line">
                自动判分 <strong>{fmtScore(autoEarned)}</strong>/{fmtScore(autoMax)} · 综合题自评{' '}
                <strong>{fmtScore(selfEarned)}</strong>/{fmtScore(selfMax)} · 用时{' '}
                <strong>{fmtTime(usedSeconds)}</strong> · 已答 {answeredQuestions}/{totalQuestions}
              </p>
            </div>
            <div className="te-summary-grid">
              {data.parts.map((part) => (
                <div key={part.id} className="te-summary-part">
                  <span className="te-summary-part-label">
                    {part.label}、{part.title}
                  </span>
                  <strong>
                    {fmtScore(partEarned(part))} / {fmtScore(partMax(part))}
                  </strong>
                </div>
              ))}
            </div>
          </div>
          <p className="te-summary-note">
            客观题、填空题与计算题的最终结果由程序自动判分；综合题采用“最终结果自动判分 + 步骤分自评”，未自评题待补分，当前总分为已确认得分。
            建议先把错题按“知识点—错因—正确切入点”记一遍，再重新限时做一次。
          </p>
        </section>
      ) : null}

      {storageKey && <section className="finale-exam-nav no-print" aria-label={submitted?'考后诊断':'题目导航'}>
        {allOutcomes.flatMap(part => part.questions.map(({question,outcome}) => {
          const pending = question.type === 'comprehensive' && selfScores[question.id] === undefined;
          const wrong = outcome.autoEarned < outcome.autoMax;
          if (submitted && !pending && !wrong && outcome.answered) return null;
          return <a key={question.id} href={`#te-${question.id}`} className="btn btn--outline">
            {question.id.startsWith('f')?'填空':question.id.startsWith('s')?'选择':'计算'}{question.id.slice(1)}
            {outcome.answered ? ' · 已答' : ' · 未答'}{marked[question.id]?' · 待检查':''}
            {submitted && pending?' · 待自评':''}{submitted && wrong && outcome.answered?' · 订正':''}
          </a>;
        }))}
        {submitted && <p>请把未答、失分与待自评题逐一处理。跨章题的表现只能说明该题所用方法，单题不足以判断整章掌握。 <Link to="/finale#review">按知识点复习</Link></p>}
      </section>}
      {data.parts.map((part) => {
        const max = partMax(part);
        return (
          <section key={part.id} className="te-part" aria-labelledby={`te-part-${part.id}`}>
            <header className="te-part-head">
              <div className="te-part-title-row">
                <span className="te-part-label">{part.label}、</span>
                <h2 className="te-part-title" id={`te-part-${part.id}`}>
                  {part.title}
                </h2>
                <span className="te-part-score">
                  {part.questions.length} 题 · 共 {fmtScore(max)} 分
                </span>
              </div>
              {part.instructions ? <div className="te-part-instructions">{part.instructions}</div> : null}
            </header>
            {part.questions.map((question, index) => renderQuestion(part, question, index))}
          </section>
        );
      })}

      <div className="te-bottom no-print">
        {!submitted ? (
          <button type="button" className="te-btn te-btn--submit te-btn--large" onClick={handleSubmitClick}>
            <Send size={16} aria-hidden="true" /> 交卷并查看成绩
          </button>
        ) : (
          <button type="button" className="te-btn te-btn--outline te-btn--large" onClick={resetExam}>
            <RotateCcw size={16} aria-hidden="true" /> 重新开始一次
          </button>
        )}
      </div>

      {confirmOpen && !submitted ? (
        <div
          className="te-confirm-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setConfirmOpen(false);
          }}
        >
          <div
            className="te-confirm-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="te-confirm-title"
            aria-describedby="te-confirm-desc"
          >
            <span className="te-confirm-icon" aria-hidden="true">
              <AlertCircle size={22} />
            </span>
            <h2 id="te-confirm-title" className="te-confirm-title">
              {unanswered ? '还有 ' + unanswered + ' 题未作答' : '确认提交本次试卷'}
            </h2>
            <p id="te-confirm-desc" className="te-confirm-desc">
              交卷后将立即判分并显示全部答案与解析，不能再修改本次作答。确定现在交卷吗？
            </p>
            <div className="te-confirm-actions">
              <button
                type="button"
                className="te-btn te-btn--ghost"
                onClick={() => setConfirmOpen(false)}
                autoFocus
              >
                继续作答
              </button>
              <button type="button" className="te-btn te-btn--submit" onClick={submitNow}>
                确认交卷
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
