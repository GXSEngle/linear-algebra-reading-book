import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, Plus, RotateCcw, X } from 'lucide-react';
import { parseNumericAnswer } from '@/lib/grading';
import { fmt } from '@/lib/math';
import {
  dependenceRelation,
  isZeroVector,
  linearCombination,
  normalize,
  rref,
  scaleVector,
  vectorsToMatrix,
  type Vector,
} from '@/lib/vectors';
import { LabFrame } from './LabFrame';
import './labs-3a.css';

const SUBSCRIPT_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const AXIS_LABELS = ['x', 'y', 'z'];
const TONES = ['teal', 'rust', 'sand', 'ink'] as const;
type Tone = (typeof TONES)[number];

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
/* Static matrix display                                               */
/* ------------------------------------------------------------------ */

interface StaticMatrixProps {
  matrix: number[][];
  caption: string;
  name: string;
  colLabels?: string[];
  pivotColumns?: number[];
  digits?: number;
}

function StaticMatrix({ matrix, caption, name, colLabels, pivotColumns = [], digits = 3 }: StaticMatrixProps) {
  const cols = matrix[0]?.length ?? 0;
  const pivotSet = new Set(pivotColumns);
  const description = matrix.map((row) => row.map((value) => num(value, digits)).join(' ')).join('；');
  return (
    <div className="lab3a-matwrap">
      <div className="lab3a-mat-caption">{caption}</div>
      <div className="lab3a-mat" role="img" aria-label={`${name}：${description}`}>
        <span className="lab3a-mat-bracket" aria-hidden="true" />
        <div
          className="lab3a-mat-grid"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(24px, auto))` }}
        >
          {colLabels
            ? colLabels.map((label, index) => (
                <span className="lab3a-mat-head" key={`head-${index}`}>
                  {label}
                </span>
              ))
            : null}
          {matrix.map((row, rowIndex) =>
            row.map((value, colIndex) => (
              <span
                key={`cell-${rowIndex}-${colIndex}`}
                className={`lab3a-mat-cell${pivotSet.has(colIndex) ? ' is-pivot' : ''}`}
              >
                {num(value, digits)}
              </span>
            )),
          )}
        </div>
        <span className="lab3a-mat-bracket lab3a-mat-bracket--right" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */

interface DependencePreset {
  id: string;
  name: string;
  dim: 2 | 3;
  vectors: Vector[];
}

const PRESETS: DependencePreset[] = [
  { id: 'independent', name: '无关', dim: 2, vectors: [[2, 1], [1, 2]] },
  { id: 'collinear', name: '共线', dim: 2, vectors: [[2, 1], [4, 2]] },
  { id: 'dependent3', name: '相关（3 个）', dim: 2, vectors: [[2, 1], [1, 2], [3, 3]] },
  { id: 'zero', name: '含零向量', dim: 2, vectors: [[2, 1], [0, 0], [1, 2]] },
  {
    id: 'space4',
    name: '3D·四向量',
    dim: 3,
    vectors: [
      [2, 1, 0],
      [1, 2, 1],
      [0, 1, 2],
      [1, 0, -1],
    ],
  },
];

const DEFAULT_PRESET = PRESETS.find((preset) => preset.id === 'dependent3') ?? PRESETS[0];

/* Plot geometry */
const VIEW_W = 420;
const VIEW_H = 356;
const PLOT2 = { x: 42, y: 12, w: 300, h: 300 };
const RANGE2 = 5;
const TICKS2 = Array.from({ length: 2 * RANGE2 + 1 }, (_, index) => index - RANGE2);

const R3 = 5;
const PLOT3 = { x: 58, y: 14, w: 304, h: 304 };
const ISO_COS = Math.cos(Math.PI / 6);
const ISO_SIN = Math.sin(Math.PI / 6);
const RAW3_MAX_X = R3 * Math.sqrt(3);
const RAW3_MAX_Y = 2 * R3;
const ISO_SCALE = Math.min(PLOT3.w / (2 * RAW3_MAX_X), PLOT3.h / (2 * RAW3_MAX_Y));
const ISO_CX = PLOT3.x + PLOT3.w / 2;
const ISO_CY = PLOT3.y + PLOT3.h / 2;
const GRID3_VALUES = Array.from({ length: 2 * R3 + 1 }, (_, index) => index - R3);

function isoRaw(vector: Vector): { x: number; y: number } {
  const [x = 0, y = 0, z = 0] = vector;
  return {
    x: (x - y) * ISO_COS,
    y: (x + y) * ISO_SIN - z,
  };
}

function project3(vector: Vector): { x: number; y: number } {
  const raw = isoRaw(vector);
  return { x: ISO_CX + raw.x * ISO_SCALE, y: ISO_CY + raw.y * ISO_SCALE };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function DependenceLab() {
  const [dim, setDim] = useState<2 | 3>(DEFAULT_PRESET.dim);
  const [vectors, setVectors] = useState<Vector[]>(() => DEFAULT_PRESET.vectors.map((vector) => [...vector]));
  const [activePreset, setActivePreset] = useState<string | null>(DEFAULT_PRESET.id);
  const [editorEpoch, setEditorEpoch] = useState(0);

  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const clip2 = `dep-clip2-${uid}`;
  const clip3 = `dep-clip3-${uid}`;
  const markerId = (tone: Tone) => `dep-marker-${tone}-${uid}`;

  /* ---------- maths ---------- */

  const matrix = useMemo(() => vectorsToMatrix(vectors, true), [vectors]);
  const reduced = useMemo(() => rref(matrix), [matrix]);
  const rank = reduced.rank;
  const dependence = useMemo(() => dependenceRelation(vectors), [vectors]);
  const dependent = dependence.dependent;
  const relationCoefficients = dependence.coefficients;
  const count = vectors.length;

  const verification = useMemo(
    () => (relationCoefficients ? linearCombination(vectors, relationCoefficients) : null),
    [vectors, relationCoefficients],
  );
  const relationVerified = relationCoefficients ? verification !== null && isZeroVector(verification, 1e-7) : false;

  const zeroIndices = vectors
    .map((vector, index) => (isZeroVector(vector) ? index : -1))
    .filter((index) => index >= 0);

  const names = vectors.map((_, index) => `v${sub(index + 1)}`);

  const moreVectorsThanDimension = count > dim;

  const spanText = (() => {
    if (dim === 2) {
      if (rank === 0) return '只张成 {0}，维数 0';
      if (rank === 1) return '张成一条过原点的直线，维数 1';
      return '张成整个 R² 平面，维数 2';
    }
    if (rank === 0) return '只张成 {0}，维数 0';
    if (rank === 1) return '张成一条过原点的直线，维数 1';
    if (rank === 2) return count >= 3 ? '所有向量共面，张成一张过原点的平面，维数 2' : '张成一张过原点的平面，维数 2';
    return '张成整个 R³ 空间，维数 3';
  })();

  /* ---------- 2D geometry ---------- */

  const px2 = (x: number) => PLOT2.x + ((x + RANGE2) / (2 * RANGE2)) * PLOT2.w;
  const py2 = (y: number) => PLOT2.y + ((RANGE2 - y) / (2 * RANGE2)) * PLOT2.h;
  const wideOrigin2 = { x: px2(0), y: py2(0) };

  const span2Direction = rank === 1 ? vectors.find((vector) => !isZeroVector(vector)) ?? null : null;
  const span2T = (() => {
    if (!span2Direction) return null;
    const [dx, dy] = span2Direction;
    const candidates = [
      Math.abs(dx) > 1e-9 ? RANGE2 / Math.abs(dx) : Infinity,
      Math.abs(dy) > 1e-9 ? RANGE2 / Math.abs(dy) : Infinity,
    ];
    return Math.min(...candidates);
  })();
  const span2Points = span2Direction && span2T
    ? {
        from: { x: -span2Direction[0] * span2T, y: -span2Direction[1] * span2T },
        to: { x: span2Direction[0] * span2T, y: span2Direction[1] * span2T },
      }
    : null;

  const labelPos2 = (tip: { x: number; y: number }, index: number) => {
    const dx = tip.x - wideOrigin2.x;
    const dy = tip.y - wideOrigin2.y;
    const length = Math.hypot(dx, dy);
    if (length < 10) {
      return {
        x: clamp(wideOrigin2.x + 14 + index * 8, PLOT2.x + 16, PLOT2.x + PLOT2.w - 16),
        y: wideOrigin2.y - 10,
      };
    }
    const side = index % 2 === 0 ? 1 : -1;
    return {
      x: clamp(tip.x + (dx / length) * 15 - (dy / length) * 7 * side, PLOT2.x + 16, PLOT2.x + PLOT2.w - 16),
      y: clamp(tip.y + (dy / length) * 15 + (dx / length) * 7 * side, PLOT2.y + 12, PLOT2.y + PLOT2.h - 10),
    };
  };

  /* ---------- 3D geometry ---------- */

  const isoOrigin = { x: ISO_CX, y: ISO_CY };

  const line3Direction = (() => {
    if (rank !== 1) return null;
    const base = vectors.find((vector) => !isZeroVector(vector));
    if (!base) return null;
    const unit = normalize(base);
    return unit ? scaleVector(R3, unit) : null;
  })();

  const planeBasis = (() => {
    if (dim !== 3 || rank !== 2 || count < 3) return null;
    const pivotColumns = reduced.pivots.slice(0, 2);
    if (pivotColumns.length < 2) return null;
    const first = normalize(vectors[pivotColumns[0]]);
    const second = normalize(vectors[pivotColumns[1]]);
    if (!first || !second) return null;
    return [scaleVector(2.2, first), scaleVector(2.2, second)] as [Vector, Vector];
  })();

  const labelPos3 = (tip: { x: number; y: number }, index: number) => {
    const dx = tip.x - isoOrigin.x;
    const dy = tip.y - isoOrigin.y;
    const length = Math.hypot(dx, dy);
    if (length < 10) {
      return {
        x: clamp(isoOrigin.x + 12 + index * 6, PLOT3.x + 14, PLOT3.x + PLOT3.w - 14),
        y: isoOrigin.y - 9,
      };
    }
    const side = index % 2 === 0 ? 1 : -1;
    return {
      x: clamp(tip.x + (dx / length) * 13 - (dy / length) * 6 * side, PLOT3.x + 14, PLOT3.x + PLOT3.w - 14),
      y: clamp(tip.y + (dy / length) * 13 + (dx / length) * 6 * side, PLOT3.y + 12, PLOT3.y + PLOT3.h - 10),
    };
  };

  /* ---------- handlers ---------- */

  const applyPreset = (preset: DependencePreset) => {
    setDim(preset.dim);
    setVectors(preset.vectors.map((vector) => [...vector]));
    setActivePreset(preset.id);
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

  const addVector = () => {
    if (vectors.length >= 4) return;
    setVectors((previous) => [...previous, new Array<number>(dim).fill(0)]);
    setActivePreset(null);
    setEditorEpoch((value) => value + 1);
  };

  const removeVector = (index: number) => {
    if (vectors.length <= 2) return;
    setVectors((previous) => previous.filter((_, position) => position !== index));
    setActivePreset(null);
    setEditorEpoch((value) => value + 1);
  };

  /* ---------- sentences ---------- */

  const columnLabels = names;
  const relationName = names;
  const plotLabel =
    dim === 2
      ? `二维坐标平面：${vectors
          .map((vector, index) => `v${sub(index + 1)} = ${vecText(vector)}`)
          .join('，')}；向量组${dependent ? '线性相关' : '线性无关'}，秩为 ${rank}。`
      : `三维坐标空间（等轴测投影）：${vectors
          .map((vector, index) => `v${sub(index + 1)} = ${vecText(vector)}`)
          .join('，')}；向量组${dependent ? '线性相关' : '线性无关'}，秩为 ${rank}。`;

  const plotNote = (() => {
    if (dim === 2) {
      if (rank === 1) return '图上的箭头都落在同一条过原点的直线上：这正是二维情形下“共线”的样子。';
      if (rank === 2 && count >= 3) return '箭头张满整个平面，向量个数比维数多，所以必有冗余关系。';
      if (rank === 2) return '两个箭头不共线，张成整个平面。';
      return '所有箭头都缩在原点。';
    }
    if (rank === 1) return '所有箭头共线，张成一条直线。';
    if (rank === 2 && count >= 3) return '所有箭头共面：它们落在同一张过原点的平面内（图中浅色平行四边形为平面示意）。';
    if (rank === 2) return '两个不共线的箭头张成一张过原点的平面。';
    if (rank === 3) {
      return count >= 4
        ? '四个向量中必有一个多余；秩仍为 3，张成整个 R³。'
        : '三个方向撑满 R³；若再加入第四个向量，一定线性相关。';
    }
    return '所有箭头都缩在原点。';
  })();

  return (
    <LabFrame
      experiment="3.2"
      title="相关还是无关：给向量组做一次体检"
      subtitle="把向量作为列排成矩阵，看它的 RREF 与秩：秩小于向量个数，就存在非零线性关系。2D / 3D 图帮助你从共线、共面、含零向量等角度理解原因。"
      observation={
        <>
          <p>
            ① 切换 2D / 3D，并添加向量直到向量个数超过维数：为什么此时一定相关？再添加一个零向量，观察它在 RREF 与关系式中的位置。
          </p>
          <p>
            ② 在“3D·四向量”预设中找出一个非零关系并回代验证；再切到“共线”预设，观察图上的箭头为什么都落在同一条过原点的直线上。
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
          <span className="lab-stat-label">向量个数 m</span>
          <span className="lab-stat-value">{count}</span>
          <span className="lab3a-stat-note">最少 2 个，最多 4 个</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">维数 n</span>
          <span className="lab-stat-value">{dim}</span>
          <span className="lab3a-stat-note">{dim === 2 ? '平面 R²' : '空间 R³'}</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">秩 r(A)</span>
          <span className="lab-stat-value lab-stat-value--teal">{rank}</span>
          <span className="lab3a-stat-note">RREF 主元列数</span>
        </div>
        <div className="lab-stat">
          <span className="lab-stat-label">线性关系</span>
          <span className={`lab-stat-value ${dependent ? 'lab-stat-value--rust' : 'lab-stat-value--teal'}`}>
            {dependent ? '线性相关' : '线性无关'}
          </span>
          <span className="lab3a-stat-note">{dependent ? `r(A) = ${rank} < ${count} = m` : `r(A) = ${rank} = m`}</span>
        </div>
      </div>

      <div className="lab3a-grid">
        <div className="lab3a-col">
          <div className="lab-panel">
            <div className="lab-panel-title">编辑向量（按列排成矩阵）</div>
            <div className="lab3a-vec-list">
              {vectors.map((vector, vectorIndex) => (
                <div className="lab3a-vec-row" key={`dep-vec-${editorEpoch}-${vectorIndex}`}>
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
                  <button
                    type="button"
                    className="lab-btn lab-btn--sm lab3a-vec-del"
                    onClick={() => removeVector(vectorIndex)}
                    disabled={vectors.length <= 2}
                    aria-label={`删除向量 v${vectorIndex + 1}`}
                    title={vectors.length <= 2 ? '至少保留 2 个向量' : `删除向量 v${vectorIndex + 1}`}
                  >
                    <X size={12} aria-hidden="true" /> 删除
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="lab-btn lab-btn--sm lab3a-vec-add"
              onClick={addVector}
              disabled={vectors.length >= 4}
              title={vectors.length >= 4 ? '最多 4 个向量' : '在末尾添加一个零向量，可继续编辑'}
            >
              <Plus size={13} aria-hidden="true" /> 添加向量
            </button>
            <p className="lab3a-hint">
              每个向量有 {dim} 个分量（−4 到 4，可填小数或分数）。新添加的向量初值为零向量；零向量本身就会带来一个非零关系。
            </p>
          </div>

          <div className="lab-panel">
            <div className="lab-panel-title">矩阵、RREF 与主元列</div>
            <div className="lab3a-scroll">
              <div className="lab3a-matrix-flow">
                <StaticMatrix
                  matrix={matrix}
                  caption="A（列依次为 v₁ …）"
                  name="矩阵 A，以向量为列"
                  colLabels={columnLabels}
                />
                <span className="lab3a-matrix-arrow" aria-hidden="true">
                  →
                </span>
                <StaticMatrix
                  matrix={reduced.matrix}
                  caption="RREF(A)（主元列高亮）"
                  name="矩阵 A 的行最简形"
                  colLabels={columnLabels}
                  pivotColumns={reduced.pivots}
                />
              </div>
            </div>
            <div className="lab3a-result-line" style={{ marginTop: 7 }}>
              A 是 {dim}×{count} 矩阵。初等行变换把 A 化为 RREF；主元列有 {reduced.pivots.length} 个
              {reduced.pivots.length > 0 ? `（第 ${reduced.pivots.map((index) => index + 1).join('、')} 列）` : ''}，
              所以 r(A) = {rank}。矩阵的值保留 3 位小数显示，判定用精确值。
            </div>
          </div>
        </div>

        <div className="lab3a-col">
          <div className="lab-panel lab3a-plot-panel">
            <div className="lab-panel-title">
              {dim === 2 ? '二维坐标平面' : '三维坐标空间（等轴测投影）'}
            </div>
            {dim === 2 ? (
              <div className="lab3a-plot-frame">
                <svg className="lab3a-plot-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label={plotLabel}>
                  <defs>
                    {(['teal', 'rust', 'sand', 'ink'] as const).map((tone) => (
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
                        <path
                          d="M 0 0 L 10 5 L 0 10 z"
                          fill={
                            tone === 'teal'
                              ? '#0f5f5a'
                              : tone === 'rust'
                                ? '#b0512b'
                                : tone === 'sand'
                                  ? '#8a774c'
                                  : '#34403e'
                          }
                        />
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
                        key={`d2-gx-${tick}`}
                        x1={px2(tick)}
                        y1={PLOT2.y}
                        x2={px2(tick)}
                        y2={PLOT2.y + PLOT2.h}
                        className="lab3a-grid-line"
                      />
                    ))}
                    {TICKS2.map((tick) => (
                      <line
                        key={`d2-gy-${tick}`}
                        x1={PLOT2.x}
                        y1={py2(tick)}
                        x2={PLOT2.x + PLOT2.w}
                        y2={py2(tick)}
                        className="lab3a-grid-line"
                      />
                    ))}
                    <line
                      x1={PLOT2.x}
                      y1={wideOrigin2.y}
                      x2={PLOT2.x + PLOT2.w - 4}
                      y2={wideOrigin2.y}
                      className="lab3a-axis-line"
                      markerEnd={`url(#${markerId('ink')})`}
                    />
                    <line
                      x1={wideOrigin2.x}
                      y1={PLOT2.y + PLOT2.h}
                      x2={wideOrigin2.x}
                      y2={PLOT2.y + 2}
                      className="lab3a-axis-line"
                      markerEnd={`url(#${markerId('ink')})`}
                    />
                    <text x={PLOT2.x + PLOT2.w - 5} y={wideOrigin2.y - 6} textAnchor="end" className="lab3a-axis-name">
                      x
                    </text>
                    <text x={wideOrigin2.x + 7} y={PLOT2.y + 12} className="lab3a-axis-name">
                      y
                    </text>
                  </g>

                  <g aria-hidden="true">
                    {TICKS2.filter((tick) => tick !== 0).map((tick) => (
                      <text key={`d2-tx-${tick}`} x={px2(tick)} y={wideOrigin2.y + 14} textAnchor="middle" className="lab3a-tick">
                        {num(tick, 0)}
                      </text>
                    ))}
                    {TICKS2.filter((tick) => tick !== 0).map((tick) => (
                      <text key={`d2-ty-${tick}`} x={wideOrigin2.x - 6} y={py2(tick) + 4} textAnchor="end" className="lab3a-tick">
                        {num(tick, 0)}
                      </text>
                    ))}
                    <text x={wideOrigin2.x - 7} y={wideOrigin2.y + 14} textAnchor="end" className="lab3a-origin-label">
                      O
                    </text>
                  </g>

                  <g clipPath={`url(#${clip2})`}>
                    {span2Points ? (
                      <>
                        <line
                          x1={px2(span2Points.from.x)}
                          y1={py2(span2Points.from.y)}
                          x2={px2(span2Points.to.x)}
                          y2={py2(span2Points.to.y)}
                          className="lab3a-span-band"
                        />
                        <line
                          x1={px2(span2Points.from.x)}
                          y1={py2(span2Points.from.y)}
                          x2={px2(span2Points.to.x)}
                          y2={py2(span2Points.to.y)}
                          className="lab3a-span-line"
                        />
                      </>
                    ) : null}

                    {vectors.map((vector, index) => {
                      if (isZeroVector(vector)) return null;
                      const tip = { x: px2(vector[0]), y: py2(vector[1]) };
                      return (
                        <line
                          key={`d2-vec-${index}`}
                          x1={wideOrigin2.x}
                          y1={wideOrigin2.y}
                          x2={tip.x}
                          y2={tip.y}
                          className={`lab3a-arrow lab3a-tone-${TONES[index] ?? 'ink'}`}
                          markerEnd={`url(#${markerId(TONES[index] ?? 'ink')})`}
                        />
                      );
                    })}
                  </g>

                  <g aria-hidden="true">
                    {vectors.map((vector, index) => {
                      if (isZeroVector(vector)) return null;
                      const position = labelPos2({ x: px2(vector[0]), y: py2(vector[1]) }, index);
                      return (
                        <text
                          key={`d2-label-${index}`}
                          x={position.x}
                          y={position.y}
                          textAnchor="middle"
                          className={`lab3a-scene-label lab3a-tone-${TONES[index] ?? 'ink'}`}
                        >
                          v{sub(index + 1)}
                        </text>
                      );
                    })}
                  </g>
                </svg>
              </div>
            ) : (
              <div className="lab3a-plot-frame">
                <svg className="lab3a-plot-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label={plotLabel}>
                  <defs>
                    {(['teal', 'rust', 'sand', 'ink'] as const).map((tone) => (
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
                        <path
                          d="M 0 0 L 10 5 L 0 10 z"
                          fill={
                            tone === 'teal'
                              ? '#0f5f5a'
                              : tone === 'rust'
                                ? '#b0512b'
                                : tone === 'sand'
                                  ? '#8a774c'
                                  : '#34403e'
                          }
                        />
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
                          key={`d3-ground-x-${tick}`}
                          x1={project3([tick, -R3, 0]).x}
                          y1={project3([tick, -R3, 0]).y}
                          x2={project3([tick, R3, 0]).x}
                          y2={project3([tick, R3, 0]).y}
                          className="lab3a-grid-line lab3a-grid-line--ground"
                        />
                      ))}
                      {GRID3_VALUES.map((tick) => (
                        <line
                          key={`d3-ground-y-${tick}`}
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

                    {line3Direction ? (
                      <>
                        <line
                          x1={project3(scaleVector(-1, line3Direction)).x}
                          y1={project3(scaleVector(-1, line3Direction)).y}
                          x2={project3(line3Direction).x}
                          y2={project3(line3Direction).y}
                          className="lab3a-span-band"
                        />
                        <line
                          x1={project3(scaleVector(-1, line3Direction)).x}
                          y1={project3(scaleVector(-1, line3Direction)).y}
                          x2={project3(line3Direction).x}
                          y2={project3(line3Direction).y}
                          className="lab3a-span-line"
                        />
                      </>
                    ) : null}

                    {planeBasis ? (
                      <polygon
                        className="lab3a-span-plane lab3a-plane-polygon"
                        points={[
                          [0, 0, 0],
                          planeBasis[0],
                          [
                            planeBasis[0][0] + planeBasis[1][0],
                            planeBasis[0][1] + planeBasis[1][1],
                            planeBasis[0][2] + planeBasis[1][2],
                          ],
                          planeBasis[1],
                        ]
                          .map((point) => {
                            const screen = project3(point);
                            return `${screen.x},${screen.y}`;
                          })
                          .join(' ')}
                      />
                    ) : null}

                    {vectors.map((vector, index) => {
                      if (isZeroVector(vector)) return null;
                      const tip = project3(vector);
                      return (
                        <line
                          key={`d3-vec-${index}`}
                          x1={isoOrigin.x}
                          y1={isoOrigin.y}
                          x2={tip.x}
                          y2={tip.y}
                          className={`lab3a-arrow lab3a-tone-${TONES[index] ?? 'ink'}`}
                          markerEnd={`url(#${markerId(TONES[index] ?? 'ink')})`}
                        />
                      );
                    })}

                    <circle cx={isoOrigin.x} cy={isoOrigin.y} r={3} className="lab3a-point lab3a-tone-ink" />
                  </g>

                  <g aria-hidden="true">
                    {vectors.map((vector, index) => {
                      if (isZeroVector(vector)) return null;
                      const position = labelPos3(project3(vector), index);
                      return (
                        <text
                          key={`d3-label-${index}`}
                          x={position.x}
                          y={position.y}
                          textAnchor="middle"
                          className={`lab3a-scene-label lab3a-tone-${TONES[index] ?? 'ink'}`}
                        >
                          v{sub(index + 1)}
                        </text>
                      );
                    })}
                  </g>
                </svg>
              </div>
            )}

            <div className="lab-legend lab3a-plot-legend">
              {vectors.map((_, index) => (
                <span className="lab-legend-item" key={`legend-${index}`}>
                  <span className={`lab3a-swatch lab3a-tone-${TONES[index] ?? 'ink'}`} /> v{sub(index + 1)}
                </span>
              ))}
              {dim === 2 && rank === 1 ? (
                <span className="lab-legend-item">
                  <span className="lab3a-swatch lab3a-swatch--span" /> 公共直线
                </span>
              ) : null}
              {dim === 3 && planeBasis ? (
                <span className="lab-legend-item">
                  <span className="lab3a-swatch lab3a-swatch--span" /> 公共平面（示意）
                </span>
              ) : null}
            </div>
            <p className="lab3a-plot-note">
              {plotNote}
              {dim === 3 ? ' 三维图采用等轴测投影：x 轴向右下、y 轴向左下、z 轴向上，地面网格位于 z = 0。' : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="lab3a-section">
        <h5 className="lab3a-section-title">
          Ax = 0 与线性关系
          <span className="lab3a-section-sub">A 以向量为列，未知量是关系系数 c₁、c₂…</span>
        </h5>
        <div className="lab3a-result">
          <div className={`lab3a-verdict ${dependent ? 'is-no' : 'is-yes'}`} role="status">
            <span className="lab3a-verdict-icon" aria-hidden="true">
              {dependent ? <X size={15} /> : <Check size={15} />}
            </span>
            <div className="lab3a-verdict-main">
              <div className="lab3a-verdict-title">
                {dependent ? '线性相关' : '线性无关'}（r(A) = {rank}，向量个数 m = {count}）
              </div>
              <div className="lab3a-verdict-text">
                {dependent
                  ? `r(A) = ${rank} < ${count} = m，所以齐次方程组 Ax = 0 有非零解，即存在不全为零的系数 c 使 c₁v₁ + … + cₘvₘ = 0。`
                  : `r(A) = ${rank} = ${count} = m，齐次方程组 Ax = 0 只有零解：没有任何不全为零的系数能把它们组合成零向量。`}
              </div>
            </div>
          </div>

          <div className="lab3a-result-line">
            <span className="lab3a-strong">张成空间：</span>
            {spanText}。
          </div>

          {dependent && relationCoefficients ? (
            <div className="lab3a-relation">
              <div className="lab3a-eq">{linearRelationText(relationCoefficients, relationName)}</div>
              <div className="lab3a-eq-sub">
                {`一个非零关系系数：c = (${relationCoefficients.map((value) => num(value, 3)).join(', ')})。`}
              </div>
              <div className="lab3a-relation-verify">
                回代验证：Σcᵢvᵢ = {verification ? vecText(verification, 4) : '—'}
                {relationVerified ? ' ✓ 零向量' : ' ✗ 请检查输入'}
              </div>
            </div>
          ) : (
            <div className="lab3a-result-line">
              {dependent
                ? '没有找到非零关系。'
                : '不存在非零线性关系：方程 c₁v₁ + … + cₘvₘ = 0 只有 c = (0, …, 0)。'}
            </div>
          )}

          <div className="lab3a-two-col">
            <div className="lab3a-subblock">
              <div className="lab3a-subblock-title">从图与矩阵看原因</div>
              {zeroIndices.length > 0 ? (
                <div className="lab3a-note is-warm" style={{ marginBottom: 6 }}>
                  <span className="lab3a-strong">含零向量：</span>
                  {zeroIndices.map((index) => `v${sub(index + 1)}`).join('、')} 是零向量。零向量与任何向量组合都能“白拿”一个非零系数（取该向量系数为 1、其余为 0），所以含零向量的向量组必相关。
                </div>
              ) : null}
              {moreVectorsThanDimension ? (
                <div className="lab3a-note is-sand" style={{ marginBottom: 6 }}>
                  <span className="lab3a-strong">个数超过维数：</span>
                  m = {count} &gt; n = {dim}。因为 r(A) ≤ n &lt; m，所以这 {count} 个 {dim} 维向量必相关 —— 无需逐个计算，只看个数就能判断。
                </div>
              ) : null}
              {rank === 2 && count === 2 && dim === 2 ? (
                <div className="lab3a-result-line">
                  两个二维向量不共线：它们张成整个平面，张成维数为 2，所以线性无关。
                </div>
              ) : null}
              {dim === 3 && rank === 2 && count >= 3 ? (
                <div className="lab3a-result-line">
                  秩为 2 意味着所有向量都落在一张过原点的平面内；在 3D 图中，浅色平行四边形画出了这张平面的一个局部。
                </div>
              ) : null}
              {dim === 3 && rank === 3 ? (
                <div className="lab3a-result-line">
                  秩为 3 说明存在三个不共面的向量，它们张成整个 R³；此时任何第 4 个向量都必然落在它们的张成空间里。
                </div>
              ) : null}
              <div className="lab3a-result-line">
                无论维数多高，判定方法都一样：把向量作为列排成矩阵 A，对 A 做初等行变换得到 RREF；主元列数就是 r(A)。图形只在 2D / 3D 中画得出来，高维时仍可只看矩阵。
              </div>
            </div>

            <div className="lab3a-subblock">
              <div className="lab3a-subblock-title">RREF 读法</div>
              <div className="lab3a-result-line">
                当前 RREF 中有 {reduced.pivots.length} 个主元列（
                {reduced.pivots.length > 0
                  ? reduced.pivots.map((index) => `第 ${index + 1} 列`).join('、')
                  : '没有主元列'}
                ），自由变量个数为 m − r(A) = {count} − {rank} = {count - rank}。
              </div>
              <div className="lab3a-result-line">
                自由变量每取一组不全为零的值，就能定出一组非零关系系数；上面的关系式就是其中一个解。关系系数并不唯一，选不同的自由变量值会得到不同的非零关系。
              </div>
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
