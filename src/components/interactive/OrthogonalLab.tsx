import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { parseNumericAnswer } from '@/lib/grading';
import { fmt } from '@/lib/math';
import {
  areLinearlyIndependent,
  coordinatesInBasis,
  dot,
  gramSchmidt,
  isOrthogonalSet,
  isOrthonormalSet,
  isZeroVector,
  norm,
  rankOfVectors,
  scaleVector,
  subtractVectors,
  type Vector,
} from '@/lib/vectors';
import { LabFrame } from './LabFrame';
import './labs-3a.css';

const SUBSCRIPT_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const AXIS_LABELS = ['x', 'y', 'z'];
const TONES = ['teal', 'rust', 'sand'] as const;
const SCENE_TONES = ['teal', 'rust', 'sand', 'ink', 'muted'] as const;
type Tone = (typeof SCENE_TONES)[number];
type PlotMode = 'input' | 'orthogonal' | 'step';

const TONE_FILL: Record<Tone, string> = {
  teal: '#0f5f5a',
  rust: '#b0512b',
  sand: '#8a774c',
  ink: '#34403e',
  muted: '#66706b',
};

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

function vecText(vector: Vector, digits = 4): string {
  return `(${vector.map((value) => num(value, digits)).join(', ')})`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/* ------------------------------------------------------------------ */
/* Draft-friendly numeric field                                        */
/* ------------------------------------------------------------------ */

interface NumberFieldProps {
  value: number;
  onChange: (next: number) => void;
  label: string;
}

function NumberField({ value, onChange, label }: NumberFieldProps) {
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
    let next = Math.max(-4, Math.min(4, parsed.value));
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
      className="lab3a-num"
      value={draft}
      aria-label={label}
      onChange={(event) => commit(event.target.value)}
      onBlur={() => {
        const parsed = parseNumericAnswer(draft);
        if (!parsed.ok || parsed.value === undefined || !Number.isFinite(parsed.value)) {
          setDraft(String(Number(lastValue.current.toFixed(4))));
          return;
        }
        let next = Math.max(-4, Math.min(4, parsed.value));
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

interface OrthogonalPreset {
  id: string;
  name: string;
  dim: 2 | 3;
  count: 2 | 3;
  vectors: Vector[];
}

const PRESETS: OrthogonalPreset[] = [
  {
    id: 'general',
    name: '一般',
    dim: 2,
    count: 2,
    vectors: [
      [2, 1],
      [1, 2],
      [1, -1],
    ],
  },
  {
    id: 'orthogonal',
    name: '已正交',
    dim: 2,
    count: 2,
    vectors: [
      [2, 1],
      [-1, 2],
      [1, -1],
    ],
  },
  {
    id: 'collinear',
    name: '共线',
    dim: 2,
    count: 2,
    vectors: [
      [1, 2],
      [2, 4],
      [1, -1],
    ],
  },
  {
    id: 'space3',
    name: '3D·三向量',
    dim: 3,
    count: 3,
    vectors: [
      [2, 1, 0],
      [1, 2, 1],
      [0, 1, 2],
    ],
  },
];

const DEFAULT_PRESET = PRESETS[0];

/* Plot geometry */
const VIEW_W = 420;
const VIEW_H = 356;
const PLOT2 = { x: 42, y: 12, w: 300, h: 300 };
const RANGE2 = 8;
const TICKS2 = Array.from({ length: 2 * RANGE2 + 1 }, (_, index) => index - RANGE2);

const R3 = 6;
const PLOT3 = { x: 48, y: 14, w: 316, h: 316 };
const ISO_COS = Math.cos(Math.PI / 6);
const ISO_SIN = Math.sin(Math.PI / 6);
const RAW3_MAX_X = R3 * Math.sqrt(3);
const RAW3_MAX_Y = 2 * R3;
const ISO_SCALE = Math.min(PLOT3.w / (2 * RAW3_MAX_X), PLOT3.h / (2 * RAW3_MAX_Y));
const ISO_CX = PLOT3.x + PLOT3.w / 2;
const ISO_CY = PLOT3.y + PLOT3.h / 2;
const GRID3_VALUES = Array.from({ length: 2 * R3 + 1 }, (_, index) => index - R3);

function project3(vector: Vector): { x: number; y: number } {
  const [x = 0, y = 0, z = 0] = vector;
  return {
    x: ISO_CX + (x - y) * ISO_COS * ISO_SCALE,
    y: ISO_CY + ((x + y) * ISO_SIN - z) * ISO_SCALE,
  };
}

/* ------------------------------------------------------------------ */
/* Small local UI helpers                                              */
/* ------------------------------------------------------------------ */

function VerifyItem({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <li className="lab3a-verify-item">
      <span className={`lab3a-verify-icon${ok ? '' : ' is-no'}`} aria-hidden="true">
        {ok ? <Check size={12} /> : <X size={12} />}
      </span>
      <span>{children}</span>
    </li>
  );
}

interface SceneArrow {
  id: string;
  to: Vector;
  tone: Tone;
  label?: string;
  labelSmall?: boolean;
  dashed?: boolean;
  dotted?: boolean;
  context?: boolean;
  bold?: boolean;
  marker?: boolean;
}

interface SceneSegment {
  id: string;
  from: Vector;
  to: Vector;
  tone: Tone;
  dashed?: boolean;
  dotted?: boolean;
}

interface SceneDot {
  id: string;
  at: Vector;
  tone: Tone;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function OrthogonalLab({ experiment = "3.3" }: { experiment?: string } = {}) {
  const [dim, setDim] = useState<2 | 3>(DEFAULT_PRESET.dim);
  const [count, setCount] = useState<2 | 3>(DEFAULT_PRESET.count);
  const [vectors, setVectors] = useState<Vector[]>(() => DEFAULT_PRESET.vectors.map((vector) => [...vector]));
  const [activePreset, setActivePreset] = useState<string | null>(DEFAULT_PRESET.id);
  const [editorEpoch, setEditorEpoch] = useState(0);
  const [plotMode, setPlotMode] = useState<PlotMode>('orthogonal');
  const [showUnit, setShowUnit] = useState(false);
  const [activeStep, setActiveStep] = useState(DEFAULT_PRESET.count - 1);

  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const clip2 = `orth-clip2-${uid}`;
  const clip3 = `orth-clip3-${uid}`;
  const markerId = (tone: Tone) => `orth-marker-${tone}-${uid}`;

  /* ---------- maths ---------- */

  const visible = useMemo(() => vectors.slice(0, count), [vectors, count]);
  const gs = useMemo(() => gramSchmidt(visible), [visible]);
  const steps = gs.steps;
  const stepIndex = Math.min(activeStep, Math.max(0, steps.length - 1));
  const activeStepData = steps[stepIndex];
  const rank = gs.rank;

  const pairData = useMemo(() => {
    const rows: Array<{
      i: number;
      j: number;
      inner: number;
      cos: number | null;
      angle: number | null;
      zero: boolean;
      orthogonal: boolean;
    }> = [];
    for (let i = 0; i < visible.length; i += 1) {
      for (let j = i + 1; j < visible.length; j += 1) {
        const inner = dot(visible[i], visible[j]);
        const lengthI = norm(visible[i]);
        const lengthJ = norm(visible[j]);
        const zero = lengthI <= 1e-9 || lengthJ <= 1e-9;
        const cos = zero ? null : clamp(inner / (lengthI * lengthJ), -1, 1);
        rows.push({
          i,
          j,
          inner,
          cos,
          angle: cos === null ? null : (Math.acos(cos) * 180) / Math.PI,
          zero,
          orthogonal: !zero && Math.abs(inner) <= 1e-8,
        });
      }
    }
    return rows;
  }, [visible]);

  const pairwiseOrthogonal = isOrthogonalSet(visible);
  const hasZeroVector = visible.some((vector) => isZeroVector(vector));
  const originalOrthogonal = pairwiseOrthogonal && !hasZeroVector;
  const originalOrthonormal = isOrthonormalSet(visible);
  const linearIndependent = gs.independent;

  const nonzeroSteps = steps
    .map((step, index) => ({ step, index }))
    .filter(({ step }) => step.norm > 1e-9);
  const zeroStepIndices = steps
    .map((step, index) => (step.norm <= 1e-9 ? index : -1))
    .filter((index) => index >= 0);

  const nonzeroOrthogonal = nonzeroSteps.map(({ step }) => step.orthogonal);
  const normalized = gs.normalized;

  const orthPairDots: Array<{ a: number; b: number; value: number }> = [];
  for (let a = 0; a < nonzeroSteps.length; a += 1) {
    for (let b = a + 1; b < nonzeroSteps.length; b += 1) {
      orthPairDots.push({
        a: nonzeroSteps[a].index,
        b: nonzeroSteps[b].index,
        value: dot(nonzeroSteps[a].step.orthogonal, nonzeroSteps[b].step.orthogonal),
      });
    }
  }

  const orthPairwiseOk = orthPairDots.every((pair) => Math.abs(pair.value) <= 1e-7);
  const stepsResidualOrthogonal = steps.every((step, index) =>
    steps.slice(0, index).every((previous) => Math.abs(dot(step.orthogonal, previous.orthogonal)) <= 1e-7),
  );
  const unitSetOrthonormal = isOrthonormalSet(normalized);
  const orthIndependent = areLinearlyIndependent(nonzeroOrthogonal);
  const vInSpanU = visible.every((vector) => coordinatesInBasis(vector, nonzeroOrthogonal).ok);
  const combinedRank = rankOfVectors([...visible, ...nonzeroOrthogonal]);
  const sameSpan = vInSpanU && orthIndependent && combinedRank === rank;

  /* ---------- display helpers ---------- */

  const pairLabel = (i: number, j: number) => `v${sub(i + 1)} · v${sub(j + 1)}`;

  const plotTitle = dim === 2 ? '二维坐标平面' : '三维坐标空间（等轴测投影）';

  /* ---------- scene building ---------- */

  const sceneArrows: SceneArrow[] = [];
  const sceneSegments: SceneSegment[] = [];
  const sceneDots: SceneDot[] = [];

  if (plotMode === 'input') {
    visible.forEach((vector, index) => {
      if (isZeroVector(vector)) return;
      sceneArrows.push({
        id: `input-${index}`,
        to: vector,
        tone: TONES[index] ?? 'ink',
        label: `v${sub(index + 1)}`,
      });
    });
  } else if (plotMode === 'orthogonal') {
    steps.forEach((step, index) => {
      const vector = showUnit ? step.normalized : step.orthogonal;
      if (!vector || norm(vector) <= 1e-9) return;
      sceneArrows.push({
        id: `orth-${index}`,
        to: vector,
        tone: TONES[index] ?? 'ink',
        label: `${showUnit ? 'e' : 'u'}${sub(index + 1)}`,
      });
    });
  } else {
    const input = activeStepData;
    const projectionSum = subtractVectors(input.input, input.orthogonal);

    steps.slice(0, stepIndex).forEach((previous, index) => {
      if (norm(previous.orthogonal) <= 1e-9) return;
      sceneArrows.push({
        id: `context-${index}`,
        to: previous.orthogonal,
        tone: TONES[index] ?? 'ink',
        label: `u${sub(index + 1)}`,
        labelSmall: true,
        context: true,
      });
    });

    if (norm(projectionSum) > 1e-9) {
      if (input.projections.length > 1) {
        input.projections.forEach((projection, index) => {
          const basisVector = steps[projection.basisIndex].orthogonal;
          const component = scaleVector(projection.coefficient, basisVector);
          if (norm(component) <= 1e-9) return;
          sceneArrows.push({
            id: `projection-${index}`,
            to: component,
            tone: TONES[projection.basisIndex] ?? 'ink',
            dotted: true,
            marker: false,
          });
        });
      }

      sceneArrows.push({
        id: 'step-input',
        to: input.input,
        tone: 'ink',
        label: `v${sub(stepIndex + 1)}`,
        dashed: true,
      });

      sceneArrows.push({
        id: 'projection-sum',
        to: projectionSum,
        tone: 'muted',
        label: 'p',
        dashed: true,
      });

      sceneDots.push({ id: 'projection-dot', at: projectionSum, tone: 'muted' });

      if (norm(input.orthogonal) > 1e-9) {
        sceneSegments.push({
          id: 'remainder-segment',
          from: projectionSum,
          to: input.input,
          tone: 'rust',
          dashed: true,
          dotted: false,
        });
        sceneArrows.push({
          id: 'step-residual',
          to: input.orthogonal,
          tone: TONES[stepIndex] ?? 'ink',
          label: `u${sub(stepIndex + 1)}`,
          bold: true,
        });
      }
    } else if (norm(input.orthogonal) > 1e-9) {
      sceneArrows.push({
        id: 'step-residual',
        to: input.orthogonal,
        tone: TONES[stepIndex] ?? 'ink',
        label: `u${sub(stepIndex + 1)}`,
        bold: true,
      });
    }
  }

  /* ---------- plot labels ---------- */

  const sceneAriaLabel = (() => {
    const prefix = dim === 2 ? '二维坐标平面' : '三维坐标空间（等轴测投影）';
    if (plotMode === 'input') {
      return `${prefix}：原始向量 ${visible
        .map((vector, index) => `v${sub(index + 1)} = ${vecText(vector)}`)
        .join('，')}。`;
    }
    if (plotMode === 'orthogonal') {
      return `${prefix}：${showUnit ? '单位化后的向量' : 'Gram–Schmidt 正交化结果'} ${steps
        .map((step, index) => {
          const vector = showUnit ? step.normalized : step.orthogonal;
          return vector
            ? `${showUnit ? 'e' : 'u'}${sub(index + 1)} = ${vecText(vector)}`
            : `${showUnit ? 'e' : 'u'}${sub(index + 1)} 为零向量（已剔除）`;
        })
        .join('，')}。`;
    }
    return `${prefix}：第 ${stepIndex + 1} 步投影分解。输入 v${sub(stepIndex + 1)} = ${vecText(
      activeStepData.input,
    )}，投影和 p = ${vecText(subtractVectors(activeStepData.input, activeStepData.orthogonal))}，余量 u${sub(
      stepIndex + 1,
    )} = ${vecText(activeStepData.orthogonal)}。`;
  })();

  const sceneLegend: Array<{ label: string; tone: Tone }> = (() => {
    if (plotMode === 'input') {
      return visible.map((_, index) => ({ label: `v${sub(index + 1)}`, tone: TONES[index] ?? 'ink' }));
    }
    if (plotMode === 'orthogonal') {
      const items: Array<{ label: string; tone: Tone }> = [];
      steps.forEach((step, index) => {
        const vector = showUnit ? step.normalized : step.orthogonal;
        if (!vector || norm(vector) <= 1e-9) return;
        items.push({ label: `${showUnit ? 'e' : 'u'}${sub(index + 1)}`, tone: TONES[index] ?? 'ink' });
      });
      return items;
    }
    const items: Array<{ label: string; tone: Tone }> = [];
    steps.slice(0, stepIndex).forEach((step, index) => {
      if (norm(step.orthogonal) <= 1e-9) return;
      items.push({ label: `u${sub(index + 1)}（已有）`, tone: TONES[index] ?? 'ink' });
    });
    const projectionSum = subtractVectors(activeStepData.input, activeStepData.orthogonal);
    if (norm(projectionSum) > 1e-9) {
      items.push({ label: `v${sub(stepIndex + 1)}（输入）`, tone: 'ink' });
      items.push({ label: 'p（投影和）', tone: 'muted' });
    }
    if (norm(activeStepData.orthogonal) > 1e-9) {
      items.push({ label: `u${sub(stepIndex + 1)}（余量）`, tone: TONES[stepIndex] ?? 'ink' });
    }
    return items;
  })();

  const plotReadNote = (() => {
    if (plotMode === 'input') {
      return '当前显示原始向量 vᵢ。切换到“正交化 u”，观察 Gram–Schmidt 之后它们怎样变成两两正交的向量。';
    }
    if (plotMode === 'orthogonal') {
      return showUnit
        ? '当前显示单位向量 eᵢ = uᵢ/‖uᵢ‖：长度都变成 1，方向两两正交；退化得到的零向量不参与单位化。'
        : '当前显示 Gram–Schmidt 正交化得到的 uᵢ；勾选“显示单位化”可看单位向量 eᵢ。';
    }
    return `当前是第 ${stepIndex + 1} 步：v${sub(stepIndex + 1)} 减去它在已有 uⱼ 上的投影和 p，余量就是 u${sub(
      stepIndex + 1,
    )}。图中虚线 p 与余量 u${sub(stepIndex + 1)} 的方向垂直（高维时垂直于整个投影平面）。`;
  })();

  /* ---------- handlers ---------- */

  const applyPreset = (preset: OrthogonalPreset) => {
    setDim(preset.dim);
    setCount(preset.count);
    setVectors(preset.vectors.map((vector) => [...vector]));
    setActivePreset(preset.id);
    setActiveStep(preset.count - 1);
    setPlotMode('orthogonal');
    setShowUnit(false);
    setEditorEpoch((value) => value + 1);
  };

  const reset = () => applyPreset(DEFAULT_PRESET);

  const changeDim = (nextDim: 2 | 3) => {
    if (nextDim === dim) return;
    setVectors((previous) => previous.map((vector) => (nextDim === 3 ? [...vector, 0] : vector.slice(0, 2))));
    setDim(nextDim);
    setActivePreset(null);
    setEditorEpoch((value) => value + 1);
  };

  const changeCount = (nextCount: 2 | 3) => {
    if (nextCount === count) return;
    setCount(nextCount);
    setActiveStep(nextCount - 1);
    setActivePreset(null);
  };

  const editComponent = (vectorIndex: number, componentIndex: number, value: number) => {
    setVectors((previous) =>
      previous.map((vector, index) =>
        index === vectorIndex
          ? vector.map((component, position) => (position === componentIndex ? value : component))
          : vector,
      ),
    );
    setActivePreset(null);
  };

  const renderScene = (
    toScreen: (vector: Vector) => { x: number; y: number },
    origin: { x: number; y: number },
    bounds: { x: number; y: number; w: number; h: number },
    clip: string,
  ) => {
    const labelPos = (tip: { x: number; y: number }, index: number) => {
      const dx = tip.x - origin.x;
      const dy = tip.y - origin.y;
      const length = Math.hypot(dx, dy);
      if (length < 10) {
        return {
          x: clamp(origin.x + 12 + index * 6, bounds.x + 16, bounds.x + bounds.w - 16),
          y: clamp(origin.y - 10, bounds.y + 12, bounds.y + bounds.h - 10),
        };
      }
      const side = index % 2 === 0 ? 1 : -1;
      return {
        x: clamp(tip.x + (dx / length) * 15 - (dy / length) * 7 * side, bounds.x + 16, bounds.x + bounds.w - 16),
        y: clamp(tip.y + (dy / length) * 15 + (dx / length) * 7 * side, bounds.y + 12, bounds.y + bounds.h - 10),
      };
    };

    return (
      <g clipPath={`url(#${clip})`}>
        {sceneSegments.map((segment) => {
          const from = toScreen(segment.from);
          const to = toScreen(segment.to);
          return (
            <line
              key={segment.id}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={`lab3a-seg lab3a-tone-${segment.tone}${segment.dashed ? ' is-dashed' : ''}${
                segment.dotted ? ' is-dotted' : ''
              }`}
            />
          );
        })}

        {sceneArrows.map((arrow) => {
          const tip = toScreen(arrow.to);
          return (
            <line
              key={arrow.id}
              x1={origin.x}
              y1={origin.y}
              x2={tip.x}
              y2={tip.y}
              className={`lab3a-arrow lab3a-tone-${arrow.tone}${arrow.dashed ? ' is-dashed' : ''}${
                arrow.dotted ? ' is-dotted' : ''
              }${arrow.context ? ' is-context' : ''}${arrow.bold ? ' is-bold' : ''}`}
              markerEnd={arrow.marker === false ? undefined : `url(#${markerId(arrow.tone)})`}
            />
          );
        })}

        {sceneDots.map((sceneDot) => {
          const point = toScreen(sceneDot.at);
          return (
            <circle
              key={sceneDot.id}
              cx={point.x}
              cy={point.y}
              r={3}
              className={`lab3a-point lab3a-tone-${sceneDot.tone}`}
            />
          );
        })}

        <circle cx={origin.x} cy={origin.y} r={2.8} className="lab3a-point lab3a-tone-ink" />

        {sceneArrows.map((arrow, index) => {
          if (!arrow.label) return null;
          const position = labelPos(toScreen(arrow.to), index);
          return (
            <text
              key={`${arrow.id}-label`}
              x={position.x}
              y={position.y}
              textAnchor="middle"
              className={`lab3a-scene-label lab3a-tone-${arrow.tone}${arrow.labelSmall ? ' is-small' : ''}`}
            >
              {arrow.label}
            </text>
          );
        })}
      </g>
    );
  };

  const px2 = (x: number) => PLOT2.x + ((x + RANGE2) / (2 * RANGE2)) * PLOT2.w;
  const py2 = (y: number) => PLOT2.y + ((RANGE2 - y) / (2 * RANGE2)) * PLOT2.h;
  const toScreen2 = (vector: Vector) => ({ x: px2(vector[0]), y: py2(vector[1]) });
  const origin2 = { x: px2(0), y: py2(0) };

  /* ---------- render ---------- */

  return (
    <LabFrame
      experiment={experiment}
      title="正交化：把斜向量掰成直角"
      subtitle="改一改向量，看内积、长度与夹角怎样变化；再逐步做 Gram–Schmidt：u₁ = v₁，u₂ = v₂ − proj_{u₁}v₂，…，最后单位化得到标准正交组。"
      observation={
        <>
          <p>
            ① 在“一般”预设下切到“投影分解”，点开第 2 步：v₂ 在 u₁ 上的投影 p 与余量 u₂ 为什么正交？u₂ 的长度与 v₂ 相比发生了什么变化？
          </p>
          <p>
            ② 切到“共线”预设：Gram–Schmidt 在哪一步得到零向量？这说明原向量组满足什么关系？再切到“已正交”预设，比较正交化前后的变化，并想一想：为什么正交向量组一定线性无关，而线性无关的向量组不一定正交？
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab3a-toolbar">
        <div className="lab3a-toolgroup">
          <span className="lab3a-tool-label">维数</span>
          <div className="segmented" role="group" aria-label="向量所在空间的维数">
            <button
              type="button"
              className={dim === 2 ? 'is-active' : ''}
              aria-pressed={dim === 2}
              onClick={() => changeDim(2)}
            >
              2D
            </button>
            <button
              type="button"
              className={dim === 3 ? 'is-active' : ''}
              aria-pressed={dim === 3}
              onClick={() => changeDim(3)}
            >
              3D
            </button>
          </div>
        </div>
        <div className="lab3a-toolgroup">
          <span className="lab3a-tool-label">向量个数</span>
          <div className="segmented" role="group" aria-label="向量的个数">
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
          <span className="lab-stat-label">张成维数</span>
          <span className="lab-stat-value lab-stat-value--teal">{rank}</span>
          <span className="lab3a-stat-note">= 正交组 U 中非零向量个数</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">原组是正交组</span>
          <span className={`lab-stat-value ${originalOrthogonal ? 'lab-stat-value--teal' : ''}`}>
            {originalOrthogonal ? '是' : '否'}
          </span>
          <span className="lab3a-stat-note">
            {hasZeroVector
              ? '含零向量，不算正交向量组'
              : pairwiseOrthogonal
                ? '两两内积为 0 且都非零'
                : '存在内积不为 0 的向量对'}
          </span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">原组是标准正交组</span>
          <span className={`lab-stat-value ${originalOrthonormal ? 'lab-stat-value--teal' : ''}`}>
            {originalOrthonormal ? '是' : '否'}
          </span>
          <span className="lab3a-stat-note">两两正交且长度全为 1</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">原组线性无关</span>
          <span className={`lab-stat-value ${linearIndependent ? 'lab-stat-value--teal' : 'lab-stat-value--rust'}`}>
            {linearIndependent ? '是' : '否'}
          </span>
          <span className="lab3a-stat-note">
            {linearIndependent ? `r = m = ${count}` : `r = ${rank} < m = ${count}，有退化`}
          </span>
        </div>
      </div>

      <div className="lab3a-grid">
        <div className="lab3a-col">
          <div className="lab-panel">
            <div className="lab-panel-title">编辑向量（{dim === 2 ? '平面' : '空间'}中的 {count} 个向量）</div>
            <div className="lab3a-vec-list">
              {visible.map((vector, vectorIndex) => (
                <div className="lab3a-vec-row" key={`orth-vec-${editorEpoch}-${vectorIndex}`}>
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
                          label={`向量 v${vectorIndex + 1} 的 ${AXIS_LABELS[componentIndex]} 分量`}
                          onChange={(next) => editComponent(vectorIndex, componentIndex, next)}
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
              分量限制在 −4 到 4（可填小数或分数）。零向量与所有向量内积为 0，但正交向量组要求每个向量都非零；施密特正交化遇到相关向量时会得到零向量。
            </p>
          </div>

          <div className="lab-panel">
            <div className="lab-panel-title">内积、长度与夹角</div>
            <div className="lab3a-norms">
              {visible.map((vector, index) => (
                <span className="lab3a-norm" key={`norm-${index}`}>
                  <span className="lab3a-norm-name">v{sub(index + 1)}</span>
                  <span>
                    ‖v{sub(index + 1)}‖ = {num(norm(vector), 4)}
                  </span>
                </span>
              ))}
            </div>
            {pairData.length > 0 ? (
              <div className="lab3a-pair-list" style={{ marginTop: 8 }}>
                {pairData.map((pair) => (
                  <div className="lab3a-pair" key={`pair-${pair.i}-${pair.j}`}>
                    <span className="lab3a-pair-name">{pairLabel(pair.i, pair.j)}</span>
                    <span>= {num(pair.inner, 4)}</span>
                    <span className="lab3a-pair-angle">
                      {pair.zero
                        ? '含零向量，夹角无定义'
                        : `cos θ = ${num(pair.cos ?? 0, 4)}，θ ≈ ${num(pair.angle ?? 0, 2)}°`}
                    </span>
                    <span className={`lab3a-badge ${pair.zero ? 'is-warn' : pair.orthogonal ? 'is-yes' : ''}`}>
                      {pair.zero ? '含零向量' : pair.orthogonal ? '正交' : '不正交'}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
            <p className="lab3a-hint">
              vᵢ · vⱼ = 0 且两者都非零 ⇔ 正交；夹角由 cos θ = (vᵢ · vⱼ)/(‖vᵢ‖‖vⱼ‖) 决定。内积与长度都随输入实时重新计算。
            </p>
            {originalOrthonormal ? (
              <div className="lab3a-note" style={{ marginTop: 8 }}>
                原向量组已经是标准正交组：两两内积为 0，且每个向量的长度都是 1。
              </div>
            ) : originalOrthogonal ? (
              <div className="lab3a-note" style={{ marginTop: 8 }}>
                原向量组已经是正交组：两两内积为 0 且都非零；不过长度不全为 1，单位化后才能得到标准正交组。
              </div>
            ) : hasZeroVector ? (
              <div className="lab3a-note is-warm" style={{ marginTop: 8 }}>
                含零向量：零向量与任何向量的内积都是 0，但“正交向量组”要求组内每个向量都非零，所以含零向量的集合不能当作正交组。
              </div>
            ) : null}
          </div>
        </div>

        <div className="lab3a-col">
          <div className="lab-panel lab3a-plot-panel">
            <div className="lab3a-plot-head">
              <div className="lab-panel-title">{plotTitle}</div>
              <div className="segmented" role="group" aria-label="图上显示的内容">
                <button
                  type="button"
                  className={plotMode === 'input' ? 'is-active' : ''}
                  aria-pressed={plotMode === 'input'}
                  onClick={() => setPlotMode('input')}
                >
                  原向量 v
                </button>
                <button
                  type="button"
                  className={plotMode === 'orthogonal' ? 'is-active' : ''}
                  aria-pressed={plotMode === 'orthogonal'}
                  onClick={() => setPlotMode('orthogonal')}
                >
                  正交化 u
                </button>
                <button
                  type="button"
                  className={plotMode === 'step' ? 'is-active' : ''}
                  aria-pressed={plotMode === 'step'}
                  onClick={() => setPlotMode('step')}
                >
                  投影分解
                </button>
              </div>
            </div>

            {plotMode === 'orthogonal' ? (
              <label className="lab3a-check">
                <input
                  type="checkbox"
                  checked={showUnit}
                  onChange={(event) => setShowUnit(event.target.checked)}
                />
                显示单位化向量 eᵢ
              </label>
            ) : null}

            {dim === 2 ? (
              <div className="lab3a-plot-frame">
                <svg className="lab3a-plot-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label={sceneAriaLabel}>
                  <defs>
                    {SCENE_TONES.map((tone) => (
                      <marker
                        key={tone}
                        id={markerId(tone)}
                        viewBox="0 0 10 10"
                        refX="8.5"
                        refY="5"
                        markerWidth="6.2"
                        markerHeight="6.2"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 0 L 10 5 L 0 10 z" fill={TONE_FILL[tone]} />
                      </marker>
                    ))}
                    <clipPath id={clip2}>
                      <rect x={PLOT2.x} y={PLOT2.y} width={PLOT2.w} height={PLOT2.h} />
                    </clipPath>
                  </defs>

                  <rect x={PLOT2.x} y={PLOT2.y} width={PLOT2.w} height={PLOT2.h} className="lab3a-plot-bg" />

                  <g aria-hidden="true">
                    {TICKS2.map((tick) => (
                      <line
                        key={`o2-gx-${tick}`}
                        x1={px2(tick)}
                        y1={PLOT2.y}
                        x2={px2(tick)}
                        y2={PLOT2.y + PLOT2.h}
                        className="lab3a-grid-line"
                      />
                    ))}
                    {TICKS2.map((tick) => (
                      <line
                        key={`o2-gy-${tick}`}
                        x1={PLOT2.x}
                        y1={py2(tick)}
                        x2={PLOT2.x + PLOT2.w}
                        y2={py2(tick)}
                        className="lab3a-grid-line"
                      />
                    ))}
                    <line
                      x1={PLOT2.x}
                      y1={origin2.y}
                      x2={PLOT2.x + PLOT2.w - 6}
                      y2={origin2.y}
                      className="lab3a-axis-line"
                    />
                    <line
                      x1={origin2.x}
                      y1={PLOT2.y + PLOT2.h}
                      x2={origin2.x}
                      y2={PLOT2.y + 6}
                      className="lab3a-axis-line"
                    />
                    <text x={PLOT2.x + PLOT2.w - 4} y={origin2.y - 6} textAnchor="end" className="lab3a-axis-name">
                      x
                    </text>
                    <text x={origin2.x + 7} y={PLOT2.y + 12} className="lab3a-axis-name">
                      y
                    </text>
                  </g>

                  <g aria-hidden="true">
                    {TICKS2.filter((tick) => tick !== 0 && tick % 2 === 0).map((tick) => (
                      <text
                        key={`o2-tx-${tick}`}
                        x={px2(tick)}
                        y={origin2.y + 14}
                        textAnchor="middle"
                        className="lab3a-tick"
                      >
                        {num(tick, 0)}
                      </text>
                    ))}
                    {TICKS2.filter((tick) => tick !== 0 && tick % 2 === 0).map((tick) => (
                      <text
                        key={`o2-ty-${tick}`}
                        x={origin2.x - 6}
                        y={py2(tick) + 4}
                        textAnchor="end"
                        className="lab3a-tick"
                      >
                        {num(tick, 0)}
                      </text>
                    ))}
                    <text x={origin2.x - 7} y={origin2.y + 14} textAnchor="end" className="lab3a-origin-label">
                      O
                    </text>
                  </g>

                  {renderScene(toScreen2, origin2, PLOT2, clip2)}
                </svg>
              </div>
            ) : (
              <div className="lab3a-plot-frame">
                <svg className="lab3a-plot-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label={sceneAriaLabel}>
                  <defs>
                    {SCENE_TONES.map((tone) => (
                      <marker
                        key={tone}
                        id={markerId(tone)}
                        viewBox="0 0 10 10"
                        refX="8.5"
                        refY="5"
                        markerWidth="6.2"
                        markerHeight="6.2"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 0 L 10 5 L 0 10 z" fill={TONE_FILL[tone]} />
                      </marker>
                    ))}
                    <clipPath id={clip3}>
                      <rect x={PLOT3.x} y={PLOT3.y} width={PLOT3.w} height={PLOT3.h} />
                    </clipPath>
                  </defs>

                  <rect x={PLOT3.x} y={PLOT3.y} width={PLOT3.w} height={PLOT3.h} className="lab3a-plot-bg" />

                  <g clipPath={`url(#${clip3})`}>
                    <g aria-hidden="true">
                      {GRID3_VALUES.map((tick) => (
                        <line
                          key={`o3-ground-x-${tick}`}
                          x1={project3([tick, -R3, 0]).x}
                          y1={project3([tick, -R3, 0]).y}
                          x2={project3([tick, R3, 0]).x}
                          y2={project3([tick, R3, 0]).y}
                          className="lab3a-grid-line lab3a-grid-line--ground"
                        />
                      ))}
                      {GRID3_VALUES.map((tick) => (
                        <line
                          key={`o3-ground-y-${tick}`}
                          x1={project3([-R3, tick, 0]).x}
                          y1={project3([-R3, tick, 0]).y}
                          x2={project3([R3, tick, 0]).x}
                          y2={project3([R3, tick, 0]).y}
                          className="lab3a-grid-line lab3a-grid-line--ground"
                        />
                      ))}
                    </g>

                    <g aria-hidden="true">
                      <line
                        x1={project3([-R3, 0, 0]).x}
                        y1={project3([-R3, 0, 0]).y}
                        x2={project3([R3, 0, 0]).x}
                        y2={project3([R3, 0, 0]).y}
                        className="lab3a-axis-line"
                        markerEnd={`url(#${markerId('ink')})`}
                      />
                      <line
                        x1={project3([0, -R3, 0]).x}
                        y1={project3([0, -R3, 0]).y}
                        x2={project3([0, R3, 0]).x}
                        y2={project3([0, R3, 0]).y}
                        className="lab3a-axis-line"
                        markerEnd={`url(#${markerId('ink')})`}
                      />
                      <line
                        x1={project3([0, 0, -R3]).x}
                        y1={project3([0, 0, -R3]).y}
                        x2={project3([0, 0, R3]).x}
                        y2={project3([0, 0, R3]).y}
                        className="lab3a-axis-line"
                        markerEnd={`url(#${markerId('ink')})`}
                      />
                      <text
                        x={clamp(project3([R3, 0, 0]).x + 9, PLOT3.x + 8, PLOT3.x + PLOT3.w - 8)}
                        y={clamp(project3([R3, 0, 0]).y + 5, PLOT3.y + 10, PLOT3.y + PLOT3.h - 10)}
                        className="lab3a-axis-name"
                      >
                        x
                      </text>
                      <text
                        x={clamp(project3([0, R3, 0]).x - 9, PLOT3.x + 8, PLOT3.x + PLOT3.w - 8)}
                        y={clamp(project3([0, R3, 0]).y + 5, PLOT3.y + 10, PLOT3.y + PLOT3.h - 10)}
                        textAnchor="end"
                        className="lab3a-axis-name"
                      >
                        y
                      </text>
                      <text
                        x={clamp(project3([0, 0, R3]).x, PLOT3.x + 8, PLOT3.x + PLOT3.w - 8)}
                        y={clamp(project3([0, 0, R3]).y - 8, PLOT3.y + 10, PLOT3.y + PLOT3.h - 10)}
                        textAnchor="middle"
                        className="lab3a-axis-name"
                      >
                        z
                      </text>
                      <text x={ISO_CX - 8} y={ISO_CY + 14} textAnchor="end" className="lab3a-origin-label">
                        O
                      </text>
                    </g>

                    {renderScene(project3, { x: ISO_CX, y: ISO_CY }, PLOT3, clip3)}
                  </g>
                </svg>
              </div>
            )}

            <div className="lab-legend lab3a-plot-legend">
              {sceneLegend.map((item) => (
                <span className="lab-legend-item" key={item.label}>
                  <span className={`lab3a-swatch lab3a-tone-${item.tone}`} /> {item.label}
                </span>
              ))}
            </div>
            <p className="lab3a-plot-note">{plotReadNote}</p>
          </div>
        </div>
      </div>

      <div className="lab3a-section">
        <h5 className="lab3a-section-title">
          Gram–Schmidt 逐步正交化
          <span className="lab3a-section-sub">u₁ = v₁；uₖ = vₖ − Σ (vₖ·uⱼ)/(uⱼ·uⱼ)·uⱼ</span>
        </h5>
        <div className="lab3a-steps">
          {steps.map((step, index) => {
            const stepActive = plotMode === 'step' && stepIndex === index;
            const zeroStep = step.norm <= 1e-9;
            const projectionSum = subtractVectors(step.input, step.orthogonal);
            const formula =
              index === 0
                ? `u₁ = v₁ = ${vecText(step.input)}`
                : step.projections.length > 0
                  ? `u${sub(index + 1)} = v${sub(index + 1)} − ${vecText(projectionSum)} = ${
                      zeroStep ? '0' : vecText(step.orthogonal)
                    }`
                  : `u${sub(index + 1)} = v${sub(index + 1)} = ${zeroStep ? '0' : vecText(step.orthogonal)}`;
            return (
              <div
                className={`lab3a-step${stepActive ? ' is-active' : ''}${zeroStep ? ' is-zero' : ''}`}
                key={`gs-step-${index}`}
              >
                <div className="lab3a-step-head">
                  <span className="lab3a-step-no">第 {index + 1} 步</span>
                  <button
                    type="button"
                    className="lab-btn lab-btn--sm"
                    aria-pressed={stepActive}
                    onClick={() => {
                      setActiveStep(index);
                      setPlotMode('step');
                    }}
                  >
                    {stepActive ? '正在图中显示' : '在图中看这一步'}
                  </button>
                </div>
                <div className="lab3a-step-math">{formula}</div>
                <div className="lab3a-step-body">
                  <div className="lab3a-step-line">
                    输入：v{sub(index + 1)} = {vecText(step.input)}，‖v{sub(index + 1)}‖ = {num(norm(step.input), 4)}
                  </div>
                  {step.projections.length > 0 ? (
                    <div className="lab3a-step-line">
                      {step.projections.map((projection) => (
                        <div key={`proj-${index}-${projection.basisIndex}`}>
                          投影系数 (v{sub(index + 1)} · u{sub(projection.basisIndex + 1)})/(u
                          {sub(projection.basisIndex + 1)} · u{sub(projection.basisIndex + 1)}) = {num(projection.coefficient, 4)}
                          ，投影向量 = {num(projection.coefficient, 4)}·u{sub(projection.basisIndex + 1)} ={' '}
                          {vecText(scaleVector(projection.coefficient, steps[projection.basisIndex].orthogonal))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="lab3a-step-line">
                      {index === 0 ? '第一步没有之前的正交向量，直接取 u₁ = v₁。' : '之前没有非零的正交向量可供投影，所以直接取 u = v。'}
                    </div>
                  )}
                  {zeroStep ? (
                    <div className="lab3a-step-note">
                      u{sub(index + 1)} = 0：v{sub(index + 1)} 落在前面 uⱼ 的张成空间里，Gram–Schmidt 在这一步退化。原向量组线性相关，零向量不能单位化。
                    </div>
                  ) : (
                    <>
                      <div className="lab3a-step-line">
                        ‖u{sub(index + 1)}‖ = {num(step.norm, 4)}，u{sub(index + 1)} 与前面所有 uⱼ 正交。
                      </div>
                      <div className="lab3a-step-line">
                        e{sub(index + 1)} = u{sub(index + 1)}/‖u{sub(index + 1)}‖ ={' '}
                        {step.normalized ? vecText(step.normalized) : '—'}
                      </div>
                    </>
                  )}
                  {index > 0 && step.projections.length > 0 ? (
                    <div className="lab3a-step-note">
                      回代：u{sub(index + 1)} + 投影和 {vecText(projectionSum)} = v{sub(index + 1)} ✓
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
        <p className="lab3a-hint">
          每张卡片都可以“在图中看这一步”。表格中的数值保留 4 位小数显示，实际判定使用未舍入的计算结果。
        </p>
      </div>

      <div className="lab3a-section">
        <h5 className="lab3a-section-title">
          正交组、单位化与验证
          <span className="lab3a-section-sub">非零、两两正交的 uᵢ 构成正交组；再除以各自的长度即得单位化结果</span>
        </h5>
        <div className="lab3a-two-col">
          <div className="lab3a-subblock">
            <div className="lab3a-subblock-title">正交组 U 与单位化结果 E</div>
            {nonzeroSteps.length > 0 ? (
              <>
                <div className="lab3a-vector-list">
                  {nonzeroSteps.map(({ step, index }) => (
                    <div className="lab3a-vector-line" key={`U-${index}`}>
                      <span className="lab3a-vector-name">u{sub(index + 1)}</span>
                      <span>= {vecText(step.orthogonal)}</span>
                      <span>
                        （‖u{sub(index + 1)}‖ = {num(step.norm, 4)}）
                      </span>
                    </div>
                  ))}
                </div>
                <div className="lab3a-vector-list" style={{ marginTop: 8 }}>
                  {nonzeroSteps.map(({ step, index }) =>
                    step.normalized ? (
                      <div className="lab3a-vector-line" key={`E-${index}`}>
                        <span className="lab3a-vector-name">e{sub(index + 1)}</span>
                        <span>= {vecText(step.normalized)}</span>
                        <span>（单位向量）</span>
                      </div>
                    ) : null,
                  )}
                </div>
              </>
            ) : (
              <div className="lab3a-result-line">没有非零的正交向量：所有输入向量都是零向量。</div>
            )}
            {zeroStepIndices.length > 0 ? (
              <div className="lab3a-note is-warm" style={{ marginTop: 8 }}>
                第 {zeroStepIndices.map((index) => index + 1).join('、')} 步的 u = 0，已从正交组中剔除；零向量不能单位化，也不能作为正交组的成员。
              </div>
            ) : (
              <div className="lab3a-result-line" style={{ marginTop: 8 }}>
                取 nonzeroSteps 中所有非零的 uᵢ：它们两两正交，所以张成维数等于非零 uᵢ 的个数。
              </div>
            )}
          </div>

          <div className="lab3a-subblock">
            <div className="lab3a-subblock-title">数值验证</div>
            <ul className="lab3a-verify-list">
              <VerifyItem ok={stepsResidualOrthogonal}>
                每一步新算出的 uₖ 都与此前所有 uⱼ 正交（uₖ · uⱼ = 0）。
              </VerifyItem>
              <VerifyItem ok={orthPairwiseOk}>
                {orthPairDots.length > 0
                  ? `正交组 U 的两两内积：${orthPairDots
                      .map((pair) => `u${sub(pair.a + 1)}·u${sub(pair.b + 1)} = ${num(pair.value, 6)}`)
                      .join('，')}。`
                  : '正交组 U 至多含一个向量，两两正交的条件空真。'}
              </VerifyItem>
              <VerifyItem ok={unitSetOrthonormal}>
                {normalized.length > 0
                  ? `单位化组 E 两两正交，且 ‖eᵢ‖ = ${normalized.map((vector) => num(norm(vector), 4)).join('、')}。`
                  : '没有单位向量：原组的所有余量都退化为零向量。'}
              </VerifyItem>
              <VerifyItem ok={orthIndependent}>
                正交组 U 含 {nonzeroSteps.length} 个非零向量，线性无关（两两正交的非零向量组必线性无关）。
              </VerifyItem>
              <VerifyItem ok={sameSpan}>
                {`张成空间不变：r(V ∪ U) = ${combinedRank} = 原组秩 ${rank}；且每个 vᵢ 都能由 U 表示。`}
              </VerifyItem>
            </ul>
            <div className="lab3a-note" style={{ marginTop: 8 }}>
              {linearIndependent
                ? '原向量组线性无关：Gram–Schmidt 没有产生零向量，得到的 uᵢ 个数与原向量个数相同。注意：线性无关不一定正交，但正交（且非零）一定线性无关。'
                : '原向量组线性相关：Gram–Schmidt 产生了零余量，正交组只保留了与原组张成空间同维数的非零向量。注意：线性无关不一定正交，但正交（且非零）一定线性无关。'}
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
