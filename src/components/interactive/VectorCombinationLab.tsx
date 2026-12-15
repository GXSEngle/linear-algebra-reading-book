import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { parseNumericAnswer } from '@/lib/grading';
import { fmt } from '@/lib/math';
import {
  dependenceRelation,
  distance,
  isZeroVector,
  linearCombination,
  rref,
  solveLinearSystem,
  vectorsToMatrix,
  type Vector,
} from '@/lib/vectors';
import { LabFrame } from './LabFrame';
import './labs-3a.css';

const SUBSCRIPT_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const AXIS_LABELS = ['x', 'y', 'z'];
const TONES = ['teal', 'rust', 'sand'] as const;
type Tone = (typeof TONES)[number] | 'ink';

function sub(n: number): string {
  return String(n)
    .split('')
    .map((digit) => SUBSCRIPT_DIGITS[Number(digit)])
    .join('');
}

function num(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return '—';
  const tidied = fmt(value, digits);
  return tidied === '0' ? '0' : tidied.replace('-', '−');
}

function vecText(vector: Vector, digits = 3): string {
  return `(${vector.map((value) => num(value, digits)).join(', ')})`;
}

/** Solve the 2×2 system a·k1 + b·k2 = target by Cramer's rule. */
function solve2x2(a: Vector, b: Vector, target: Vector): number[] | null {
  const det = a[0] * b[1] - a[1] * b[0];
  if (Math.abs(det) < 1e-9) return null;
  return [
    (target[0] * b[1] - target[1] * b[0]) / det,
    (a[0] * target[1] - a[1] * target[0]) / det,
  ];
}

function linearRelationText(coefficients: number[], names: string[]): string {
  const terms: string[] = [];
  coefficients.forEach((coefficient, index) => {
    if (Math.abs(coefficient) < 1e-9) return;
    const magnitude = Math.abs(coefficient);
    const body = Math.abs(magnitude - 1) < 1e-9 ? names[index] : `${num(magnitude, 3)}·${names[index]}`;
    if (terms.length === 0) {
      terms.push(`${coefficient < 0 ? '−' : ''}${body}`);
    } else {
      terms.push(`${coefficient < 0 ? '−' : '+'} ${body}`);
    }
  });
  return terms.length > 0 ? `${terms.join(' ')} = 0` : '0 = 0';
}

/* ------------------------------------------------------------------ */
/* Draft-friendly numeric field                                        */
/* ------------------------------------------------------------------ */

interface NumberFieldProps {
  value: number;
  onChange: (next: number) => void;
  label: string;
  min: number;
  max: number;
  className?: string;
}

/**
 * A text field that lets the user type "-", "1/2" or an unfinished number
 * before it commits. The numeric model stays clamped, while the draft keeps
 * valid textual forms (so fractions are not rewritten mid-typing).
 */
function NumberField({ value, onChange, label, min, max, className = '' }: NumberFieldProps) {
  const [draft, setDraft] = useState(() => String(Number(value.toFixed(4))));
  const lastValue = useRef(value);

  useEffect(() => {
    if (Math.abs(value - lastValue.current) > 1e-9) {
      lastValue.current = value;
      setDraft(String(Number(value.toFixed(4))));
    }
  }, [value]);

  const commit = (text: string) => {
    setDraft(text);
    const parsed = parseNumericAnswer(text);
    if (!parsed.ok || parsed.value === undefined || !Number.isFinite(parsed.value)) return;
    let next = parsed.value;
    next = Math.max(min, Math.min(max, next));
    next = Number(next.toFixed(6));
    lastValue.current = next;
    if (Math.abs(next - parsed.value) > 1e-12) setDraft(String(next));
    onChange(next);
  };

  return (
    <input
      type="text"
      inputMode="decimal"
      autoComplete="off"
      spellCheck={false}
      className={`lab3a-num${className ? ` ${className}` : ''}`}
      value={draft}
      aria-label={label}
      onChange={(event) => commit(event.target.value)}
      onBlur={() => {
        const parsed = parseNumericAnswer(draft);
        if (!parsed.ok || parsed.value === undefined || !Number.isFinite(parsed.value)) {
          setDraft(String(Number(lastValue.current.toFixed(4))));
          return;
        }
        let next = Math.max(min, Math.min(max, parsed.value));
        next = Number(next.toFixed(6));
        lastValue.current = next;
        setDraft(String(next));
        onChange(next);
      }}
      onFocus={(event) => event.currentTarget.select()}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */

interface CombinationPreset {
  id: string;
  name: string;
  count: 2 | 3;
  vectors: Vector[];
  target: Vector;
  coefficients: number[];
}

const PRESETS: CombinationPreset[] = [
  {
    id: 'independent',
    name: '不共线',
    count: 2,
    vectors: [
      [2, 1],
      [1, 2],
      [3, 3],
    ],
    target: [3, 0],
    coefficients: [1, 1, 0],
  },
  {
    id: 'collinear-ok',
    name: '共线·可表示',
    count: 2,
    vectors: [
      [1, 1],
      [2, 2],
      [3, 3],
    ],
    target: [3, 3],
    coefficients: [1, 1, 0],
  },
  {
    id: 'collinear-no',
    name: '共线·不可表示',
    count: 2,
    vectors: [
      [2, 1],
      [-4, -2],
      [3, 3],
    ],
    target: [1, 2],
    coefficients: [1, 1, 0],
  },
  {
    id: 'redundant',
    name: '三向量·冗余',
    count: 3,
    vectors: [
      [2, 1],
      [1, 2],
      [3, 3],
    ],
    target: [3, 0],
    coefficients: [2, -1, 0],
  },
];

const DEFAULT_PRESET = PRESETS[0];

const K_MIN = -3;
const K_MAX = 3;
const VECTOR_LIMIT = 4;
const TARGET_LIMIT = 6;
const RANGE = 8;

/* Plot geometry: a square data window so angles and orthogonality are not
   visually distorted. */
const VIEW_W = 420;
const VIEW_H = 356;
const PLOT = { x: 42, y: 12, w: 300, h: 300 };

const TICKS = Array.from({ length: 2 * RANGE + 1 }, (_, index) => index - RANGE);

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function VectorCombinationLab() {
  const [count, setCount] = useState<2 | 3>(DEFAULT_PRESET.count);
  const [vectors, setVectors] = useState<Vector[]>(() => DEFAULT_PRESET.vectors.map((v) => [...v]));
  const [target, setTarget] = useState<Vector>(() => [...DEFAULT_PRESET.target]);
  const [coefficients, setCoefficients] = useState<number[]>(() => [...DEFAULT_PRESET.coefficients]);
  const [activePreset, setActivePreset] = useState<string | null>(DEFAULT_PRESET.id);
  const [editorEpoch, setEditorEpoch] = useState(0);

  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const clipId = `vc-clip-${uid}`;
  const markerId = (tone: Tone) => `vc-marker-${tone}-${uid}`;

  /* ---------- maths (all derived live from vectors.ts) ---------- */

  const visibleVectors = useMemo(() => vectors.slice(0, count), [vectors, count]);
  const visibleCoefficients = useMemo(() => coefficients.slice(0, count), [coefficients, count]);

  const matrix = useMemo(() => vectorsToMatrix(visibleVectors, true), [visibleVectors]);
  const reduced = useMemo(() => rref(matrix), [matrix]);
  const spanDim = reduced.rank;

  const solution = useMemo(() => solveLinearSystem(matrix, target), [matrix, target]);
  const representable = solution.consistent;
  const uniqueRepresentation = representable && solution.freeColumns.length === 0;

  const cramer = count === 2 && spanDim === 2 ? solve2x2(visibleVectors[0], visibleVectors[1], target) : null;
  const uniqueCoefficients = uniqueRepresentation ? (cramer ?? solution.particular) : null;

  const relation = useMemo(
    () => (spanDim < count ? dependenceRelation(visibleVectors) : null),
    [spanDim, count, visibleVectors],
  );

  const combination = useMemo(
    () => linearCombination(visibleVectors, visibleCoefficients),
    [visibleVectors, visibleCoefficients],
  );

  const matchesTarget = representable && distance(combination, target) <= 0.03;

  const determinant =
    count === 2 ? visibleVectors[0][0] * visibleVectors[1][1] - visibleVectors[0][1] * visibleVectors[1][0] : null;

  const allZero = spanDim === 0;
  const collinearOnly = spanDim === 1;

  const collinearDirection = useMemo(() => {
    if (spanDim !== 1) return null;
    return visibleVectors.find((vector) => !isZeroVector(vector)) ?? null;
  }, [spanDim, visibleVectors]);

  const names = visibleVectors.map((_, index) => `v${sub(index + 1)}`);
  const fillable =
    representable &&
    solution.particular !== null &&
    solution.particular.every((value) => Math.abs(value) <= K_MAX + 1e-9);

  const comboFormula = visibleVectors.map((_, index) => `k${sub(index + 1)}${names[index]}`).join(' + ');

  /* ---------- geometry ---------- */

  const px = (x: number) => PLOT.x + ((x + RANGE) / (2 * RANGE)) * PLOT.w;
  const py = (y: number) => PLOT.y + ((RANGE - y) / (2 * RANGE)) * PLOT.h;
  const toPx = (vector: Vector) => ({ x: px(vector[0]), y: py(vector[1]) });

  const origin = { x: px(0), y: py(0) };

  const spanT = (() => {
    if (!collinearDirection) return null;
    const [dx, dy] = collinearDirection;
    const limitX = Math.abs(dx) > 1e-9 ? RANGE / Math.abs(dx) : Infinity;
    const limitY = Math.abs(dy) > 1e-9 ? RANGE / Math.abs(dy) : Infinity;
    return Math.min(limitX, limitY) || RANGE;
  })();

  const spanEnd = spanT && collinearDirection ? { x: collinearDirection[0] * spanT, y: collinearDirection[1] * spanT } : null;
  const spanStart = spanT && collinearDirection ? { x: -collinearDirection[0] * spanT, y: -collinearDirection[1] * spanT } : null;

  const pathPoints: Array<{ x: number; y: number }> = [{ x: 0, y: 0 }];
  visibleVectors.forEach((vector, index) => {
    const previous = pathPoints[pathPoints.length - 1];
    pathPoints.push({
      x: previous.x + vector[0] * visibleCoefficients[index],
      y: previous.y + vector[1] * visibleCoefficients[index],
    });
  });

  const comboEndpoint = toPx(combination);
  const comboInRange = Math.abs(combination[0]) <= RANGE && Math.abs(combination[1]) <= RANGE;

  const labelPos = (tip: { x: number; y: number }, index: number) => {
    const dx = tip.x - origin.x;
    const dy = tip.y - origin.y;
    const length = Math.hypot(dx, dy);
    if (length < 10) {
      return { x: clamp(origin.x + 14 + index * 8, PLOT.x + 18, PLOT.x + PLOT.w - 18), y: origin.y - 10 };
    }
    const offset = 15;
    const side = index % 2 === 0 ? 1 : -1;
    return {
      x: clamp(tip.x + (dx / length) * offset - (dy / length) * 7 * side, PLOT.x + 16, PLOT.x + PLOT.w - 16),
      y: clamp(tip.y + (dy / length) * offset + (dx / length) * 7 * side, PLOT.y + 12, PLOT.y + PLOT.h - 10),
    };
  };

  const pointLabel = (point: { x: number; y: number }, dy: number) => ({
    x: clamp(point.x, PLOT.x + 16, PLOT.x + PLOT.w - 16),
    y: clamp(point.y + dy, PLOT.y + 14, PLOT.y + PLOT.h - 8),
  });

  /* ---------- handlers ---------- */

  const setVectorComponent = (vectorIndex: number, componentIndex: number, value: number) => {
    setVectors((previous) =>
      previous.map((vector, index) =>
        index === vectorIndex
          ? vector.map((component, position) => (position === componentIndex ? value : component))
          : vector,
      ),
    );
    setActivePreset(null);
  };

  const setTargetComponent = (componentIndex: number, value: number) => {
    setTarget((previous) => previous.map((component, index) => (index === componentIndex ? value : component)));
    setActivePreset(null);
  };

  const setCoefficient = (index: number, value: number) => {
    setCoefficients((previous) => previous.map((coefficient, i) => (i === index ? value : coefficient)));
    setActivePreset(null);
  };

  const applyPreset = (preset: CombinationPreset) => {
    setCount(preset.count);
    setVectors(preset.vectors.map((vector) => [...vector]));
    setTarget([...preset.target]);
    setCoefficients([...preset.coefficients]);
    setActivePreset(preset.id);
    setEditorEpoch((value) => value + 1);
  };

  const reset = () => applyPreset(DEFAULT_PRESET);

  const fillRepresentation = () => {
    if (!solution.particular) return;
    setCoefficients((previous) =>
      previous.map((coefficient, index) => (index < count ? solution.particular![index] : coefficient)),
    );
    setActivePreset(null);
  };

  const changeCount = (nextCount: 2 | 3) => {
    setCount(nextCount);
    setActivePreset(null);
  };

  /* ---------- representation sentences ---------- */

  const spanName = allZero ? '{0}' : collinearOnly ? '直线' : 'R²';
  const spanNote = allZero ? '只含零向量，维数 0' : collinearOnly ? '过原点的直线，维数 1' : '张成整个平面，维数 2';

  let verdictTitle: string;
  let verdictText: string;
  if (representable) {
    verdictTitle = '可以线性表示：t 落在张成子空间内';
    if (allZero) {
      verdictText = '所有生成向量都是零向量，只能表示零向量。此时 t = (0, 0)，但系数可以任意取，表示不唯一。';
    } else if (collinearOnly && count === 2) {
      verdictText =
        'v₁、v₂ 共线（成比例），只能张成一条过原点的直线。t 恰好落在这条直线上，所以可以表示；但同一个 t 有无穷多组系数，表示不唯一。';
    } else if (collinearOnly) {
      verdictText =
        '这几个向量都落在同一条过原点的直线上，张成维数为 1。t 恰好在这条直线上，可以表示；系数不唯一。';
    } else if (uniqueRepresentation) {
      verdictText =
        'v₁、v₂ 不共线，张成整个 R² 平面。任意目标向量都能表示，而且表示系数唯一。';
    } else {
      verdictText =
        count === 3
          ? '三个向量张成整个 R² 平面，但其中至少有一个是多余的（张成维数 2 < 向量个数 3），所以表示系数不唯一。'
          : '目标向量落在张成子空间内，但生成向量线性相关，所以表示系数不唯一。';
    }
  } else {
    verdictTitle = '不能线性表示：t 不在张成子空间内';
    if (collinearOnly && count === 2) {
      verdictText =
        'v₁、v₂ 共线，只能张成一条过原点的直线；而 t 不在这条直线上。因此无论 k₁、k₂ 怎样取值，组合点始终留在这条直线上，到不了 t。';
    } else if (collinearOnly) {
      verdictText =
        '这些向量都落在同一条过原点的直线上，张成维数为 1；t 不在这条直线上，所以不能表示。再增加系数也不会离开直线。';
    } else if (allZero) {
      verdictText = '所有生成向量都是零向量，张成空间只有 {0}；t 不是零向量，所以不能表示。';
    } else {
      verdictText = '把 t 与生成向量放在一起后，方程没有解：t 不在生成向量张成的子空间内。';
    }
  }

  const generalSolution = (() => {
    if (!representable || !solution.particular) return null;
    const particular = vecText(solution.particular, 3);
    if (solution.nullBasis.length === 0) return null;
    const params = solution.nullBasis.map((basisVector, index) =>
      `${solution.nullBasis.length === 1 ? 's' : `s${sub(index + 1)}`}·${vecText(basisVector, 3)}`,
    );
    return `${particular} + ${params.join(' + ')}`;
  })();

  const generalSolutionParams =
    solution.nullBasis.length <= 1 ? 's' : 's₁、s₂';

  const relationNames = names;

  const currentKText = `(${visibleCoefficients.map((value) => num(value, 2)).join(', ')})`;

  const plotLabel = [
    `坐标平面：${visibleVectors.map((vector, index) => `v${sub(index + 1)} = ${vecText(vector)}`).join('，')}。`,
    `目标 t = ${vecText(target)}；当前组合 c = ${vecText(combination)}。`,
    `张成子空间维数 ${spanDim}。`,
    representable ? '目标向量可以表示。' : '目标向量不能表示。',
    matchesTarget ? '当前组合点与目标点重合。' : '',
  ].join('');

  const legendVectors = visibleVectors.map((_, index) => ({
    tone: TONES[index] ?? 'ink',
    name: names[index],
  }));

  /* ---------- render ---------- */

  return (
    <LabFrame
      experiment="3.1"
      title="线性组合：把目标向量“拼”出来"
      subtitle="固定向量，拖动 k₁、k₂：每一个线性组合 k₁v₁ + k₂v₂ 都是平面上的一点。换一组向量和目标，看看什么样的目标能被“拼”出来。"
      observation={
        <>
          <p>
            ① 在“不共线”预设下，把 k₁、k₂ 调到多少，组合点 c 才与目标 t 重合？对应的唯一表示系数是什么？再切到“共线·可表示”：目标还在直线上，表示系数为什么不再唯一？
          </p>
          <p>
            ② 切到“共线·不可表示”：为什么无论怎么调系数，组合点都到不了 t？再切到“三向量·冗余”：三个向量张成整个平面，为什么表示系数反而不唯一？找出它们之间的一个非零线性关系。
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab3a-toolbar">
        <div className="lab3a-toolgroup">
          <span className="lab3a-tool-label">向量个数</span>
          <div className="segmented" role="group" aria-label="生成向量的个数">
            <button
              type="button"
              className={count === 2 ? 'is-active' : ''}
              aria-pressed={count === 2}
              onClick={() => changeCount(2)}
            >
              2 个
            </button>
            <button
              type="button"
              className={count === 3 ? 'is-active' : ''}
              aria-pressed={count === 3}
              onClick={() => changeCount(3)}
            >
              3 个
            </button>
          </div>
        </div>
        <div className="lab3a-toolgroup">
          <span className="lab3a-tool-label">预设</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="lab-btn lab3a-preset"
              aria-pressed={activePreset === preset.id}
              onClick={() => applyPreset(preset)}
            >
              {preset.name}
            </button>
          ))}
        </div>
        <div className="lab3a-toolgroup lab3a-toolgroup--end">
          <button type="button" className="lab-btn" onClick={reset}>
            <RotateCcw size={14} aria-hidden="true" /> 重置
          </button>
        </div>
      </div>

      <div className="lab-stats lab3a-stats">
        <div className="lab-stat">
          <span className="lab-stat-label">张成子空间</span>
          <span className={`lab-stat-value ${spanDim === 2 ? 'lab-stat-value--teal' : spanDim === 1 ? 'lab-stat-value--rust' : ''}`}>
            {spanName}
          </span>
          <span className="lab3a-stat-note">{spanNote}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">目标 t 能否表示</span>
          <span className={`lab-stat-value ${representable ? 'lab-stat-value--teal' : 'lab-stat-value--rust'}`}>
            {representable ? '能' : '不能'}
          </span>
          <span className="lab3a-stat-note">{representable ? 't 在张成空间内' : 't 在张成空间外'}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">表示系数</span>
          <span className={`lab-stat-value ${uniqueRepresentation ? 'lab-stat-value--teal' : representable ? 'lab-stat-value--rust' : ''}`}>
            {uniqueRepresentation ? '唯一' : representable ? '不唯一' : '—'}
          </span>
          <span className="lab3a-stat-note">
            {uniqueRepresentation ? '生成向量线性无关' : representable ? '存在多余向量 / 共线' : '无表示系数'}
          </span>
        </div>
      </div>

      <div className="lab3a-grid">
        <div className="lab3a-col">
          <div className="lab-panel">
            <div className="lab-panel-title">生成向量（2 维，可编辑）</div>
            <div className="lab3a-vec-list">
              {visibleVectors.map((vector, vectorIndex) => (
                <div className="lab3a-vec-row" key={`vec-${editorEpoch}-${vectorIndex}`}>
                  <span className="lab3a-vec-name">v{sub(vectorIndex + 1)} =</span>
                  <span className="lab3a-vec-coords">
                    <span className="lab3a-paren" aria-hidden="true">
                      (
                    </span>
                    {vector.map((value, componentIndex) => (
                      <span className="lab3a-coord" key={componentIndex}>
                        {componentIndex > 0 ? (
                          <span className="lab3a-comma" aria-hidden="true">
                            ,
                          </span>
                        ) : null}
                        <span className="lab3a-coord-label" aria-hidden="true">
                          {AXIS_LABELS[componentIndex]}
                        </span>
                        <NumberField
                          value={value}
                          min={-VECTOR_LIMIT}
                          max={VECTOR_LIMIT}
                          label={`向量 v${vectorIndex + 1} 的 ${AXIS_LABELS[componentIndex]} 分量`}
                          onChange={(next) => setVectorComponent(vectorIndex, componentIndex, next)}
                        />
                      </span>
                    ))}
                    <span className="lab3a-paren" aria-hidden="true">
                      )
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <p className="lab3a-hint">
              向量分量限制在 −{VECTOR_LIMIT} 到 {VECTOR_LIMIT}（可填小数或分数，如 <code>1/2</code>）。两个向量共线 ⇔ 一个是另一个的倍数；不共线时，它们张成整个平面。
            </p>
          </div>

          <div className="lab-panel">
            <div className="lab-panel-title">目标向量 t（可编辑）</div>
            <div className="lab3a-target-row" key={`target-${editorEpoch}`}>
              <span className="lab3a-vec-name">t =</span>
              <span className="lab3a-vec-coords">
                <span className="lab3a-paren" aria-hidden="true">
                  (
                </span>
                {target.map((value, componentIndex) => (
                  <span className="lab3a-coord" key={componentIndex}>
                    {componentIndex > 0 ? (
                      <span className="lab3a-comma" aria-hidden="true">
                        ,
                      </span>
                    ) : null}
                    <span className="lab3a-coord-label" aria-hidden="true">
                      {AXIS_LABELS[componentIndex]}
                    </span>
                    <NumberField
                      value={value}
                      min={-TARGET_LIMIT}
                      max={TARGET_LIMIT}
                      label={`目标向量 t 的 ${AXIS_LABELS[componentIndex]} 分量`}
                      onChange={(next) => setTargetComponent(componentIndex, next)}
                    />
                  </span>
                ))}
                <span className="lab3a-paren" aria-hidden="true">
                  )
                </span>
              </span>
              <button
                type="button"
                className="lab-btn lab-btn--sm lab3a-vec-del"
                onClick={() => {
                  setTarget([0, 0]);
                  setActivePreset(null);
                }}
              >
                置零
              </button>
            </div>
            <p className="lab3a-hint">目标向量用图中的空心圈表示；动一动它，看看还能不能落在组合点 c 上。</p>
          </div>

          <div className="lab-panel">
            <div className="lab-panel-title">组合系数 k（拖动滑块或直接输入，−3…3）</div>
            <div className="lab3a-coeff-list">
              {visibleVectors.map((_, index) => (
                <div className="lab3a-coeff-row" key={`coeff-${index}`}>
                  <span className="lab3a-coeff-name">k{sub(index + 1)}</span>
                  <input
                    type="range"
                    className="lab-range lab3a-range"
                    min={K_MIN}
                    max={K_MAX}
                    step={0.1}
                    value={visibleCoefficients[index]}
                    aria-label={`系数 k${index + 1} 的滑块`}
                    onChange={(event) => setCoefficient(index, Number(event.target.value))}
                  />
                  <NumberField
                    key={`knum-${editorEpoch}-${index}`}
                    value={visibleCoefficients[index]}
                    min={K_MIN}
                    max={K_MAX}
                    label={`系数 k${index + 1} 的数值`}
                    className="lab3a-num--k"
                    onChange={(next) => setCoefficient(index, next)}
                  />
                </div>
              ))}
            </div>
            <p className="lab3a-hint">
              虚线折线把 k₁v₁、k₂v₂… 首尾相接：它的终点就是组合点 c。当 c 与目标点 t 重合时，就找到了 t 的一组表示系数。
            </p>
          </div>
        </div>

        <div className="lab3a-col">
          <div className="lab-panel lab3a-plot-panel">
            <div className="lab-panel-title">坐标平面：生成向量、目标与当前组合</div>
            <div className="lab3a-plot-frame">
              <svg className="lab3a-plot-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label={plotLabel}>
                <defs>
                  <marker
                    id={markerId('teal')}
                    viewBox="0 0 10 10"
                    refX="8.5"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f5f5a" />
                  </marker>
                  <marker
                    id={markerId('rust')}
                    viewBox="0 0 10 10"
                    refX="8.5"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#b0512b" />
                  </marker>
                  <marker
                    id={markerId('sand')}
                    viewBox="0 0 10 10"
                    refX="8.5"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#8a774c" />
                  </marker>
                  <marker
                    id={`${markerId('ink')}-target`}
                    viewBox="0 0 10 10"
                    refX="8.5"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#34403e" />
                  </marker>
                  <clipPath id={clipId}>
                    <rect x={PLOT.x} y={PLOT.y} width={PLOT.w} height={PLOT.h} />
                  </clipPath>
                </defs>

                <rect x={PLOT.x} y={PLOT.y} width={PLOT.w} height={PLOT.h} className="lab3a-plot-bg" />

                {spanDim === 2 ? (
                  <rect x={PLOT.x} y={PLOT.y} width={PLOT.w} height={PLOT.h} className="lab3a-span-plane" />
                ) : null}

                <g aria-hidden="true">
                  {TICKS.map((tick) => (
                    <line
                      key={`gx-${tick}`}
                      x1={px(tick)}
                      y1={PLOT.y}
                      x2={px(tick)}
                      y2={PLOT.y + PLOT.h}
                      className="lab3a-grid-line"
                    />
                  ))}
                  {TICKS.map((tick) => (
                    <line
                      key={`gy-${tick}`}
                      x1={PLOT.x}
                      y1={py(tick)}
                      x2={PLOT.x + PLOT.w}
                      y2={py(tick)}
                      className="lab3a-grid-line"
                    />
                  ))}
                </g>

                <g aria-hidden="true">
                  <line
                    x1={PLOT.x}
                    y1={origin.y}
                    x2={PLOT.x + PLOT.w - 6}
                    y2={origin.y}
                    className="lab3a-axis-line"
                  />
                  <line
                    x1={origin.x}
                    y1={PLOT.y + PLOT.h}
                    x2={origin.x}
                    y2={PLOT.y + 6}
                    className="lab3a-axis-line"
                  />
                  <text x={PLOT.x + PLOT.w - 4} y={origin.y - 6} textAnchor="end" className="lab3a-axis-name">
                    x
                  </text>
                  <text x={origin.x + 7} y={PLOT.y + 12} className="lab3a-axis-name">
                    y
                  </text>
                </g>

                <g aria-hidden="true">
                  {TICKS.filter((tick) => tick !== 0 && tick % 2 === 0).map((tick) => (
                    <text
                      key={`tx-${tick}`}
                      x={px(tick)}
                      y={origin.y + 14}
                      textAnchor="middle"
                      className="lab3a-tick"
                    >
                      {num(tick, 0)}
                    </text>
                  ))}
                  {TICKS.filter((tick) => tick !== 0 && tick % 2 === 0).map((tick) => (
                    <text
                      key={`ty-${tick}`}
                      x={origin.x - 6}
                      y={py(tick) + 4}
                      textAnchor="end"
                      className="lab3a-tick"
                    >
                      {num(tick, 0)}
                    </text>
                  ))}
                  <text x={origin.x - 7} y={origin.y + 14} textAnchor="end" className="lab3a-origin-label">
                    O
                  </text>
                </g>

                <g clipPath={`url(#${clipId})`}>
                  {spanDim === 1 && collinearDirection && spanStart && spanEnd ? (
                    <>
                      <line
                        x1={px(spanStart.x)}
                        y1={py(spanStart.y)}
                        x2={px(spanEnd.x)}
                        y2={py(spanEnd.y)}
                        className="lab3a-span-band"
                      />
                      <line
                        x1={px(spanStart.x)}
                        y1={py(spanStart.y)}
                        x2={px(spanEnd.x)}
                        y2={py(spanEnd.y)}
                        className="lab3a-span-line"
                      />
                    </>
                  ) : null}

                  <polyline
                    className="lab3a-generation"
                    points={pathPoints.map((point) => `${px(point.x)},${py(point.y)}`).join(' ')}
                  />
                  {pathPoints.slice(1, -1).map((point, index) => (
                    <circle
                      key={`step-dot-${index}`}
                      cx={px(point.x)}
                      cy={py(point.y)}
                      r={2.3}
                      className="lab3a-ghost-dot"
                    />
                  ))}

                  {!isZeroVector(target) ? (
                    <line
                      x1={origin.x}
                      y1={origin.y}
                      x2={px(target[0])}
                      y2={py(target[1])}
                      className="lab3a-target-arrow"
                      markerEnd={`url(#${markerId('ink')}-target)`}
                    />
                  ) : null}

                  {visibleVectors.map((vector, index) => {
                    if (isZeroVector(vector)) return null;
                    const tip = toPx(vector);
                    return (
                      <line
                        key={`vector-${index}`}
                        x1={origin.x}
                        y1={origin.y}
                        x2={tip.x}
                        y2={tip.y}
                        className={`lab3a-arrow lab3a-tone-${TONES[index]}`}
                        markerEnd={`url(#${markerId(TONES[index])})`}
                      />
                    );
                  })}

                  <circle cx={px(target[0])} cy={py(target[1])} r={6.5} className="lab3a-target-ring" />
                  <circle cx={px(target[0])} cy={py(target[1])} r={1.7} className="lab3a-target-dot" />

                  {comboInRange ? (
                    <>
                      {matchesTarget ? (
                        <circle cx={comboEndpoint.x} cy={comboEndpoint.y} r={11} className="lab3a-match-ring" />
                      ) : null}
                      <circle cx={comboEndpoint.x} cy={comboEndpoint.y} r={4.6} className="lab3a-combo-dot" />
                    </>
                  ) : null}
                </g>

                <g aria-hidden="true">
                  <text x={PLOT.x + 7} y={PLOT.y + 17} className="lab3a-span-label">
                    {spanDim === 2
                      ? '张成：整个平面 R²'
                      : spanDim === 1
                        ? '张成：过原点的直线'
                        : '张成：只有零向量'}
                  </text>
                  {comboInRange ? (
                    <text
                      {...pointLabel(comboEndpoint, 18)}
                      textAnchor="middle"
                      className="lab3a-scene-label is-combo"
                    >
                      c
                    </text>
                  ) : null}
                  <text
                    x={clamp(px(target[0]), PLOT.x + 16, PLOT.x + PLOT.w - 16)}
                    y={clamp(py(target[1]) - 11, PLOT.y + 14, PLOT.y + PLOT.h - 8)}
                    textAnchor="middle"
                    className="lab3a-scene-label is-target"
                  >
                    t
                  </text>
                  {visibleVectors.map((vector, index) => {
                    if (isZeroVector(vector)) return null;
                    const position = labelPos(toPx(vector), index);
                    return (
                      <text
                        key={`label-${index}`}
                        x={position.x}
                        y={position.y}
                        textAnchor="middle"
                        className={`lab3a-scene-label lab3a-tone-${TONES[index]}`}
                      >
                        v{sub(index + 1)}
                      </text>
                    );
                  })}
                </g>
              </svg>
            </div>

            <div className="lab-legend lab3a-plot-legend">
              {legendVectors.map((item) => (
                <span className="lab-legend-item" key={item.name}>
                  <span className={`lab3a-swatch lab3a-tone-${item.tone}`} /> {item.name}
                </span>
              ))}
              <span className="lab-legend-item">
                <span className="lab3a-swatch lab3a-swatch--target" /> 目标 t
              </span>
              <span className="lab-legend-item">
                <span className="lab3a-swatch lab3a-swatch--combo" /> 组合点 c
              </span>
              <span className="lab-legend-item">
                <span className="lab3a-swatch lab3a-swatch--span" /> 张成区域
              </span>
            </div>
            <p className="lab3a-plot-note">
              读图：带箭头的 vᵢ 是给定向量；虚线折线按 k₁、k₂、k₃ 的顺序首尾相接，终点是当前组合 c；空心圈是目标 t。
              {!comboInRange ? ' 当前组合点已超出 −8…8 的坐标范围。' : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="lab3a-section">
        <h5 className="lab3a-section-title">
          表示结论
          <span className="lab3a-section-sub">所有数值由当前向量与目标实时计算</span>
        </h5>
        <div className="lab3a-result">
          <div className="lab3a-eq">
            当前组合：c = {comboFormula} = {vecText(combination)}，其中 k = {currentKText}
            <div className="lab3a-eq-sub">
              {isZeroVector(target) ? '目标 t = (0, 0)。' : `目标 t = ${vecText(target)}。`}
              组合点、表示存在性与系数个数都会随输入实时改变。
            </div>
          </div>

          <div className={`lab3a-verdict ${representable ? 'is-yes' : 'is-no'}`} role="status">
            <span className="lab3a-verdict-icon" aria-hidden="true">
              {representable ? <Check size={15} /> : <X size={15} />}
            </span>
            <div className="lab3a-verdict-main">
              <div className="lab3a-verdict-title">{verdictTitle}</div>
              <div className="lab3a-verdict-text">{verdictText}</div>
            </div>
          </div>

          {matchesTarget ? (
            <div className="lab3a-note">
              <span className="lab3a-strong">命中目标：</span>当前组合点 c 与目标点 t 重合（c = t = {vecText(target)}）。这是一组可行的表示系数。
            </div>
          ) : null}

          <div className="lab3a-two-col">
            <div className="lab3a-subblock">
              <div className="lab3a-subblock-title">表示系数</div>
              {!representable ? (
                <div className="lab3a-result-line">
                  目标 t 不在张成子空间内，方程 k₁v₁ + k₂v₂{count === 3 ? ' + k₃v₃' : ''} = t 无解。
                </div>
              ) : uniqueRepresentation && uniqueCoefficients ? (
                <>
                  <div className="lab3a-eq-line">
                    k = ({uniqueCoefficients.map((value) => num(value, 4)).join(', ')})
                  </div>
                  <div className="lab3a-result-line">
                    {count === 2 && determinant !== null && Math.abs(determinant) > 1e-9
                      ? `解 2×2 方程组得上述唯一解；det(v₁, v₂) = ${num(determinant, 4)} ≠ 0，所以 v₁、v₂ 不共线、线性无关。`
                      : '生成向量线性无关，表示系数唯一。'}
                  </div>
                </>
              ) : generalSolution ? (
                <>
                  <div className="lab3a-eq-line">
                    一般解：k = {generalSolution}
                    其中 {generalSolutionParams} 为任意实数。
                  </div>
                  <div className="lab3a-eq-sub">
                    一组表示系数：{solution.particular ? vecText(solution.particular, 3) : '—'}；方程组有无穷多解。
                  </div>
                </>
              ) : (
                <div className="lab3a-result-line">存在表示，但系数不唯一。</div>
              )}

              <div className="lab3a-result-actions">
                <button
                  type="button"
                  className="lab-btn lab-btn--sm lab-btn--primary"
                  onClick={fillRepresentation}
                  disabled={!fillable}
                  title={
                    !representable
                      ? '当前目标不能被表示，无法填入系数'
                      : fillable
                        ? '把 k₁、k₂… 调到方程组给出的一组表示系数'
                        : '存在表示，但某一系数的绝对值超过 3，超出滑块范围'
                  }
                >
                  {uniqueRepresentation ? '把 k 调到唯一表示系数' : '把 k 调到一组表示系数'}
                </button>
                {representable && !fillable ? (
                  <span className="lab3a-hint" style={{ marginTop: 0 }}>
                    表示系数超出滑块范围（−3…3），可换一组目标或先手动调整系数。
                  </span>
                ) : null}
              </div>
            </div>

            <div className="lab3a-subblock">
              <div className="lab3a-subblock-title">共线、冗余与张成</div>
              {relation?.coefficients ? (
                <>
                  <div className="lab3a-result-line">
                    <span className="lab3a-strong">非零线性关系：</span>
                    <span className="lab3a-eq-line">
                      {linearRelationText(relation.coefficients, relationNames)}
                    </span>
                  </div>
                  <div className="lab3a-result-line">
                    系数向量 ({relation.coefficients.map((value) => num(value, 3)).join(', ')}) 不为零。这说明这些向量线性相关；表示系数可以相差这个关系的任意倍数。
                  </div>
                </>
              ) : (
                <div className="lab3a-result-line">
                  这 {count} 个向量线性无关：不存在不全为零的系数使它们的组合为零。
                </div>
              )}
              <div className="lab3a-result-line">
                {spanDim === 2
                  ? '张成整个 R² 平面：任意目标向量原则上都能被“拼”出来。'
                  : spanDim === 1
                    ? '张成一条过原点的直线：只有落在这条直线上的目标才能表示；系数一般不唯一。'
                    : '只张成 {0}：只有零目标能表示，而且系数可以任意取。'}
              </div>
              {count === 3 ? (
                <div className="lab3a-result-line">
                  三个 2 维向量一定线性相关（向量个数 3 &gt; 维数 2），所以只要 t 能被表示，表示系数就不唯一。
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
