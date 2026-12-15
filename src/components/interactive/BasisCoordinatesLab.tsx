import { useId, useMemo, useState } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import { fmt, type Matrix } from '@/lib/math';
import {
  coordinatesInBasis,
  isZeroVector,
  linearCombination,
  type Vector,
} from '@/lib/vectors';
import './labs-3b.css';

type PresetId = 'standard' | 'rotated' | 'scaled' | 'skew' | 'collinear' | 'zero';

const PRESETS: Array<{ id: PresetId; label: string; data: Matrix }> = [
  { id: 'standard', label: '标准基 e₁,e₂', data: [[1, 0, 2], [0, 1, 1]] },
  { id: 'rotated', label: '正交斜基', data: [[1, -1, 1], [1, 1, 2]] },
  { id: 'scaled', label: '拉伸正交基', data: [[2, 0, 2], [0, 1.5, 3]] },
  { id: 'skew', label: '非正交斜基', data: [[1, 1, 2], [0, 1, 1]] },
  { id: 'collinear', label: '共线（不是基）', data: [[1, 2, 2], [1, 2, 1]] },
  { id: 'zero', label: '含零向量', data: [[0, 1, 2], [0, 1, 2]] },
];

const DEFAULT_DATA: Matrix = [[1, 0, 2], [0, 1, 1]];
const DEFAULT_PRESET: PresetId = 'standard';

function clone(matrix: Matrix): Matrix {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function vecText(v: Vector): string {
  return `(${v.map((x) => nice(x)).join(', ')})`;
}

/** "2·e₁ + e₂" (or "0" when every coefficient is zero). */
function combinationExpr(labels: string[], coefficients: number[]): string {
  const parts: string[] = [];
  coefficients.forEach((coefficient, index) => {
    if (Math.abs(coefficient) <= 1e-9) return;
    const magnitude = Math.abs(coefficient);
    const body =
      Math.abs(magnitude - 1) <= 1e-9
        ? labels[index]
        : `${nice(magnitude)}·${labels[index]}`;
    if (parts.length === 0) {
      parts.push(coefficient < 0 ? `−${body}` : body);
    } else {
      parts.push(coefficient < 0 ? `− ${body}` : `+ ${body}`);
    }
  });
  return parts.length > 0 ? parts.join(' ') : '0';
}

interface CustomGridLine {
  a: Vector;
  b: Vector;
}

interface CustomGrid {
  lines: CustomGridLine[];
  step1: number;
  step2: number;
}

/**
 * Integer-coordinate grid of the custom basis b₁,b₂, clipped to the view box by
 * the SVG. Spans are bounded so even a nearly-collinear (but still valid) basis
 * cannot generate a huge number of lines.
 */
function buildCustomGrid(b1: Vector, b2: Vector, range: number): CustomGrid | null {
  const det = b1[0] * b2[1] - b1[1] * b2[0];
  if (Math.abs(det) < 1e-9) return null;

  const corners: Array<[number, number]> = [
    [-range, -range],
    [range, -range],
    [-range, range],
    [range, range],
  ];
  const c1Values: number[] = [];
  const c2Values: number[] = [];
  corners.forEach(([x, y]) => {
    c1Values.push((x * b2[1] - b2[0] * y) / det);
    c2Values.push((b1[0] * y - x * b1[1]) / det);
  });
  const minC1 = Math.min(...c1Values);
  const maxC1 = Math.max(...c1Values);
  const minC2 = Math.min(...c2Values);
  const maxC2 = Math.max(...c2Values);
  const step1 = Math.max(1, Math.ceil((maxC1 - minC1) / 9));
  const step2 = Math.max(1, Math.ceil((maxC2 - minC2) / 9));

  const lines: CustomGridLine[] = [];
  const start1 = Math.ceil(minC1 / step1) * step1;
  const count1 = Math.max(0, Math.floor((maxC1 - start1) / step1) + 1);
  for (let index = 0; index < count1; index += 1) {
    const c1 = start1 + index * step1;
    lines.push({
      a: [
        c1 * b1[0] + minC2 * b2[0],
        c1 * b1[1] + minC2 * b2[1],
      ],
      b: [
        c1 * b1[0] + maxC2 * b2[0],
        c1 * b1[1] + maxC2 * b2[1],
      ],
    });
  }
  const start2 = Math.ceil(minC2 / step2) * step2;
  const count2 = Math.max(0, Math.floor((maxC2 - start2) / step2) + 1);
  for (let index = 0; index < count2; index += 1) {
    const c2 = start2 + index * step2;
    lines.push({
      a: [
        minC1 * b1[0] + c2 * b2[0],
        minC1 * b1[1] + c2 * b2[1],
      ],
      b: [
        maxC1 * b1[0] + c2 * b2[0],
        maxC1 * b1[1] + c2 * b2[1],
      ],
    });
  }
  return { lines, step1, step2 };
}

const PLOT_SIZE = 360;
const PLOT_PAD = 28;
const PLOT_SPAN = PLOT_SIZE - PLOT_PAD * 2;

interface BasisPlotProps {
  b1: Vector;
  b2: Vector;
  v: Vector;
  viewRange: number;
  coordinates: number[] | null;
  customGrid: CustomGrid | null;
  showCustomGrid: boolean;
}

/** 2D coordinate plot: standard grid, optional b₁,b₂ coordinate grid, arrows. */
function BasisPlot({
  b1,
  b2,
  v,
  viewRange,
  coordinates,
  customGrid,
  showCustomGrid,
}: BasisPlotProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `lab3b-plot-clip-${uid}`;
  const markerB1 = `lab3b-arrow-b1-${uid}`;
  const markerB2 = `lab3b-arrow-b2-${uid}`;
  const markerV = `lab3b-arrow-v-${uid}`;

  const sx = (x: number) => PLOT_PAD + ((x + viewRange) / (2 * viewRange)) * PLOT_SPAN;
  const sy = (y: number) => PLOT_PAD + ((viewRange - y) / (2 * viewRange)) * PLOT_SPAN;
  const toPixel = (x: number, y: number): [number, number] => [sx(x), sy(y)];

  const gridStep = viewRange > 12 ? Math.ceil(viewRange / 10) : 1;
  const gridValues: number[] = [];
  for (let k = -viewRange; k <= viewRange; k += gridStep) gridValues.push(k);

  const showDecomposition =
    coordinates !== null && (Math.abs(coordinates[0]) > 1e-9 || Math.abs(coordinates[1]) > 1e-9);
  const c1 = coordinates?.[0] ?? 0;
  const c2 = coordinates?.[1] ?? 0;
  const d1: Vector = [c1 * b1[0], c1 * b1[1]];
  const d2: Vector = [c2 * b2[0], c2 * b2[1]];

  const plotLabel = [
    `坐标平面。b₁ = ${vecText(b1)}，b₂ = ${vecText(b2)}，v = ${vecText(v)}。`,
    coordinates
      ? `v 在标准基下的坐标为 ${vecText(v)}，在 b₁,b₂ 下的坐标为 (${coordinates
          .map((value) => nice(value))
          .join(', ')})。`
      : 'b₁,b₂ 不能作为基，v 在 b₁,b₂ 下的坐标不存在或不唯一。',
  ].join('');

  const arrow = (
    vector: Vector,
    lineClass: string,
    markerId: string,
    label: string,
    labelClass: string,
  ) => {
    const [ex, ey] = toPixel(vector[0], vector[1]);
    const [ox, oy] = toPixel(0, 0);
    const length = Math.hypot(ex - ox, ey - oy);
    if (length < 1.5) {
      return (
        <>
          <circle cx={ox} cy={oy} r={3.2} className={`lab3b-vector-dot ${lineClass}`} />
          <text
            x={ox + 8}
            y={oy + 15}
            textAnchor="start"
            className={`lab3b-plot-label ${labelClass}`}
          >
            {label}
          </text>
        </>
      );
    }
    const labelX = ex + (vector[0] >= 0 ? 8 : -8);
    const labelY = ey + (vector[1] >= 0 ? -8 : 16);
    return (
      <>
        <line
          x1={ox}
          y1={oy}
          x2={ex}
          y2={ey}
          className={`lab3b-vector ${lineClass}`}
          markerEnd={`url(#${markerId})`}
        />
        <text
          x={labelX}
          y={labelY}
          textAnchor={vector[0] >= 0 ? 'start' : 'end'}
          className={`lab3b-plot-label ${labelClass}`}
        >
          {label}
        </text>
      </>
    );
  };

  const origin: [number, number] = toPixel(0, 0);

  return (
    <svg
      className="lab3b-plot"
      viewBox={`0 0 ${PLOT_SIZE} ${PLOT_SIZE}`}
      role="img"
      aria-label={plotLabel}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={PLOT_PAD} y={PLOT_PAD} width={PLOT_SPAN} height={PLOT_SPAN} />
        </clipPath>
        <marker
          id={markerB1}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 Z" className="lab3b-marker-b1" />
        </marker>
        <marker
          id={markerB2}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 Z" className="lab3b-marker-b2" />
        </marker>
        <marker
          id={markerV}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 Z" className="lab3b-marker-v" />
        </marker>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Standard basis grid */}
        {gridValues.map((k) => (
          <g key={`standard-${k}`}>
            <line
              className="lab3b-grid-line"
              x1={sx(k)}
              y1={PLOT_PAD}
              x2={sx(k)}
              y2={PLOT_PAD + PLOT_SPAN}
            />
            <line
              className="lab3b-grid-line"
              x1={PLOT_PAD}
              y1={sy(k)}
              x2={PLOT_PAD + PLOT_SPAN}
              y2={sy(k)}
            />
          </g>
        ))}

        {/* Custom basis grid, drawn only for an independent pair of vectors */}
        {showCustomGrid && customGrid
          ? customGrid.lines.map((line, index) => {
              const [x1, y1] = toPixel(line.a[0], line.a[1]);
              const [x2, y2] = toPixel(line.b[0], line.b[1]);
              return (
                <line
                  key={`custom-${index}`}
                  className="lab3b-custom-grid-line"
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                />
              );
            })
          : null}

        {/* Axes */}
        <line
          className="lab3b-axis"
          x1={PLOT_PAD}
          y1={origin[1]}
          x2={PLOT_PAD + PLOT_SPAN}
          y2={origin[1]}
        />
        <line
          className="lab3b-axis"
          x1={origin[0]}
          y1={PLOT_PAD}
          x2={origin[0]}
          y2={PLOT_PAD + PLOT_SPAN}
        />

        {/* Coordinate decomposition v = c₁b₁ + c₂b₂ */}
        {showDecomposition && coordinates ? (
          <g>
            {(() => {
              const pv = toPixel(v[0], v[1]);
              const p1 = toPixel(d1[0], d1[1]);
              const p2 = toPixel(d2[0], d2[1]);
              return (
                <>
                  <line
                    className="lab3b-decomp-line lab3b-decomp-line--b1"
                    x1={origin[0]}
                    y1={origin[1]}
                    x2={p1[0]}
                    y2={p1[1]}
                  />
                  <line
                    className="lab3b-decomp-line lab3b-decomp-line--b2"
                    x1={origin[0]}
                    y1={origin[1]}
                    x2={p2[0]}
                    y2={p2[1]}
                  />
                  <line
                    className="lab3b-decomp-line"
                    x1={p1[0]}
                    y1={p1[1]}
                    x2={pv[0]}
                    y2={pv[1]}
                  />
                  <line
                    className="lab3b-decomp-line"
                    x1={p2[0]}
                    y1={p2[1]}
                    x2={pv[0]}
                    y2={pv[1]}
                  />
                  <circle cx={p1[0]} cy={p1[1]} r={2.2} className="lab3b-decomp-dot" />
                  <circle cx={p2[0]} cy={p2[1]} r={2.2} className="lab3b-decomp-dot" />
                </>
              );
            })()}
          </g>
        ) : null}

        {arrow(b1, 'lab3b-vector-b1', markerB1, 'b₁', 'lab3b-plot-label--b1')}
        {arrow(b2, 'lab3b-vector-b2', markerB2, 'b₂', 'lab3b-plot-label--b2')}
        {arrow(v, 'lab3b-vector-v', markerV, 'v', 'lab3b-plot-label--v')}

        <text x={origin[0] + 7} y={origin[1] + 15} className="lab3b-plot-origin">
          O
        </text>
      </g>

      <text x={PLOT_PAD + PLOT_SPAN - 8} y={origin[1] - 7} textAnchor="end" className="lab3b-axis-label">
        x
      </text>
      <text x={origin[0] + 8} y={PLOT_PAD + 13} className="lab3b-axis-label">
        y
      </text>
    </svg>
  );
}

export function BasisCoordinatesLab() {
  const [data, setData] = useState<Matrix>(() => clone(DEFAULT_DATA));
  const [preset, setPreset] = useState<PresetId | 'custom'>(DEFAULT_PRESET);
  const [showCustomGrid, setShowCustomGrid] = useState(true);

  const b1: Vector = [data[0][0], data[1][0]];
  const b2: Vector = [data[0][1], data[1][1]];
  const v: Vector = [data[0][2], data[1][2]];

  const coordinate = coordinatesInBasis(v, [b1, b2]);
  const basisRank = coordinate.basisRank;
  const validBasis = basisRank === 2;
  const coordinates = validBasis && coordinate.ok && coordinate.coordinates ? coordinate.coordinates : null;
  const vInSpan = coordinate.augmentedRank === coordinate.basisRank;
  const det = b1[0] * b2[1] - b1[1] * b2[0];
  const b1Zero = isZeroVector(b1);
  const b2Zero = isZeroVector(b2);
  const zeroCount = (b1Zero ? 1 : 0) + (b2Zero ? 1 : 0);

  const maxAbs = Math.max(
    1,
    ...b1.map((value) => Math.abs(value)),
    ...b2.map((value) => Math.abs(value)),
    ...v.map((value) => Math.abs(value)),
  );
  const viewRange = Math.max(4, Math.ceil(maxAbs) + 1);
  const customGrid = useMemo(
    () => (validBasis ? buildCustomGrid(b1, b2, viewRange) : null),
    // b1/b2 are rebuilt from data; data, validBasis and viewRange cover the inputs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, validBasis, viewRange],
  );

  const standardExpr = combinationExpr(['e₁', 'e₂'], [v[0], v[1]]);
  const customExpr = coordinates
    ? combinationExpr(['b₁', 'b₂'], coordinates)
    : null;
  const sliderBound = Math.max(
    4,
    Math.ceil(Math.max(Math.abs(coordinates?.[0] ?? 0), Math.abs(coordinates?.[1] ?? 0), 1)),
  );
  const slidersEnabled = validBasis && coordinates !== null;

  const loadPreset = (id: PresetId) => {
    const found = PRESETS.find((item) => item.id === id);
    if (!found) return;
    setData(clone(found.data));
    setPreset(id);
  };

  const resetAll = () => {
    setData(clone(DEFAULT_DATA));
    setPreset(DEFAULT_PRESET);
    setShowCustomGrid(true);
  };

  const handleEdit = (next: Matrix) => {
    setData(next);
    setPreset('custom');
  };

  const setCoordinate = (which: 0 | 1, nextValue: number) => {
    if (!validBasis || !coordinates) return;
    const nextCoordinates = [...coordinates];
    nextCoordinates[which] = nextValue;
    const nextV = linearCombination([b1, b2], nextCoordinates);
    setData((previous) => {
      const next = clone(previous);
      next[0][2] = nextV[0];
      next[1][2] = nextV[1];
      return next;
    });
    setPreset('custom');
  };

  const basisBadge = validBasis ? (
    <span className="lab3b-badge is-ok">b₁,b₂ 线性无关 → 是 R² 的基</span>
  ) : (
    <span className="lab3b-badge is-bad">不是基（张成空间维数 {basisRank}）</span>
  );

  const customCoordinateError =
    basisRank === 0
      ? 'b₁、b₂ 都是零向量：张成空间只有零向量，坐标不存在或不唯一。'
      : !vInSpan
        ? 'v 不在 b₁、b₂ 张成的直线上：无法由它们线性表示，坐标不存在。'
        : 'v 在 b₁、b₂ 张成的直线上：表示系数不唯一（去掉多余的向量后才唯一）。';

  const basisIssueText =
    basisRank === 0
      ? 'b₁、b₂ 都是零向量：它们张成的空间只有零向量，维数为 0，不能作为 R² 的基。'
      : zeroCount > 0
        ? 'b₁、b₂ 中含零向量，并且它们共线：只能张成一条直线，维数为 1，不能作为 R² 的基。'
        : 'b₁、b₂ 共线：只能张成一条直线，维数为 1，不能作为 R² 的基。';

  return (
    <LabFrame
      experiment="3.6"
      title="基与坐标：同一向量在不同基下为什么坐标不同"
      subtitle={
        <>
          在 2D 平面中调整基 b₁,b₂ 与目标向量 v：同时读出 v 在标准基 e₁,e₂ 和自定义基 b₁,b₂
          下的坐标；拖动坐标滑块，观察 v = c₁b₁ + c₂b₂ 如何沿自定义坐标网格移动。
        </>
      }
      observation={
        <>
          <p>
            切到“正交斜基”预设：v = (1,2) 在标准基下的坐标是什么？在 b₁ = (1,1)、b₂ = (−1,1)
            下又是多少？拖动 c₁、c₂ 滑块让 v 沿自定义网格移动。为什么 b₁,b₂ 不共线时任意 v 都能被唯一表示？
          </p>
          <p>
            分别切到“共线（不是基）”和“含零向量”预设：v 能被 b₁,b₂ 表示吗？坐标唯一吗？再在“共线”预设里把
            v 改成 (2,2)（落在直线上），比较提示的变化。
          </p>
        </>
      }
    >
      <div className="lab-toolbar lab3b-toolbar">
        <span className="lab3b-toolbar-label">预设</span>
        <div className="lab3b-toolgroup">
          {PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="lab-btn"
              aria-pressed={preset === item.id}
              onClick={() => loadPreset(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="lab3b-spacer" aria-hidden="true" />
        <div className="lab3b-toolgroup lab3b-toolgroup--actions">
          <button type="button" className="lab-btn" onClick={resetAll}>
            重置
          </button>
        </div>
      </div>

      <div className="lab3b-basis-top">
        <div className="lab3b-plotcol">
          <div className="lab3b-plot-head">
            <div>
              <div className="lab3b-block-head lab3b-plot-title">
                <span>坐标平面</span>
                <span className="lab3b-hint lab3b-inline-hint">
                  实线：b₁,b₂,v；浅线：标准网格；虚线：自定义坐标网格
                </span>
              </div>
            </div>
            <button
              type="button"
              className="lab-btn lab-btn--sm"
              aria-pressed={showCustomGrid}
              disabled={!validBasis}
              onClick={() => setShowCustomGrid((value) => !value)}
              title={validBasis ? '显示或隐藏 b₁,b₂ 的整数坐标网格' : 'b₁,b₂ 不是基，无法画自定义网格'}
            >
              自定义网格
            </button>
          </div>

          <div className="lab3b-plotwrap">
            <BasisPlot
              b1={b1}
              b2={b2}
              v={v}
              viewRange={viewRange}
              coordinates={coordinates}
              customGrid={customGrid}
              showCustomGrid={showCustomGrid}
            />
          </div>

          <div className="lab3b-plotlegend" aria-label="图例">
            <span className="lab3b-legend-item">
              <span className="lab3b-arrow-key lab3b-arrow-key--b1" aria-hidden="true" />
              b₁
            </span>
            <span className="lab3b-legend-item">
              <span className="lab3b-arrow-key lab3b-arrow-key--b2" aria-hidden="true" />
              b₂
            </span>
            <span className="lab3b-legend-item">
              <span className="lab3b-arrow-key lab3b-arrow-key--v" aria-hidden="true" />
              v
            </span>
            <span className="lab3b-legend-item">
              <span className="lab3b-line-key" aria-hidden="true" />
              标准基网格
            </span>
            <span className="lab3b-legend-item">
              <span className="lab3b-line-key lab3b-line-key--dashed" aria-hidden="true" />
              自定义坐标网格
            </span>
            <span className="lab3b-legend-item">
              <span className="lab3b-line-key lab3b-line-key--faint" aria-hidden="true" />
              坐标分解平行四边形
            </span>
          </div>

          {customGrid && showCustomGrid && (customGrid.step1 > 1 || customGrid.step2 > 1) ? (
            <p className="lab3b-hint lab3b-mt-xs">
              自定义网格线较密，已按 Δc₁ = {customGrid.step1}、Δc₂ = {customGrid.step2} 的间距绘制。
            </p>
          ) : null}
          <p className="lab3b-hint lab3b-mt-xs">
            横轴、纵轴是标准基 e₁,e₂ 的方向；网格线随基向量变化。坐标分解的细虚线表示{' '}
            <M>{String.raw`v=c_1b_1+c_2b_2`}</M>。
          </p>
        </div>

        <div className="lab3b-basis-side">
          <div className="lab3b-editor-panel">
            <div className="lab3b-editor-head">
              <span>基 b₁,b₂ 与目标向量 v（每列一个 2 维向量）</span>
              <span className="lab3b-hint lab3b-inline-hint">
                每列一个 2 维向量：上行为 x 分量，下行为 y 分量；可直接修改
              </span>
            </div>
            <div className="lab3b-editwrap lab3b-editwrap--basis">
              <MatrixEditor
                value={data}
                onChange={handleEdit}
                ariaLabel="编辑基向量 b₁、b₂ 与目标向量 v"
                rowLabels={['x', 'y']}
                colLabels={['b₁', 'b₂', 'v']}
              />
            </div>
            <p className="lab3b-hint lab3b-mt-xs">
              b₁ = {vecText(b1)}，b₂ = {vecText(b2)}，v = {vecText(v)}；行列式为{' '}
              <strong className="lab3b-strong">{nice(det)}</strong>。
            </p>
          </div>

          <div className="lab3b-basis-status">
            <div className="lab3b-basis-badges">
              {basisBadge}
              <span className="lab3b-badge is-neutral">
                张成空间维数 dim L(b₁,b₂) = {basisRank}
              </span>
            </div>
            {!validBasis ? (
              <p className="lab3b-warn">
                {basisIssueText}
                {customCoordinateError}
              </p>
            ) : (
              <p className="lab3b-hint">
                b₁,b₂ 线性无关，因此它们张成整个 R²（维数 2）并且是 R² 的一组基；R² 中每个向量 v
                都有唯一的坐标 (c₁,c₂)。
              </p>
            )}
          </div>

          <div className="lab3b-coord-cols">
            <div className="lab3b-coord">
              <div className="lab3b-coord-label">标准基 e₁,e₂ 下的坐标</div>
              <div className="lab3b-coord-value">({nice(v[0])}, {nice(v[1])})</div>
              <div className="lab3b-equation">v = {standardExpr}</div>
            </div>
            <div className={`lab3b-coord${validBasis ? '' : ' is-missing'}`}>
              <div className="lab3b-coord-label">自定义基 b₁,b₂ 下的坐标</div>
              {validBasis && coordinates ? (
                <>
                  <div className="lab3b-coord-value">
                    ({coordinates.map((value) => nice(value)).join(', ')})
                  </div>
                  <div className="lab3b-equation">v = {customExpr}</div>
                </>
              ) : (
                <>
                  <div className="lab3b-coord-value lab3b-coord-value--missing">—</div>
                  <div className="lab3b-equation">
                    {basisRank === 0
                      ? '零向量基：无唯一坐标'
                      : !vInSpan
                        ? '不存在：v 不在张成空间中'
                        : '不唯一：张成空间维数小于 2'}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="lab3b-sliders">
            <div className="lab3b-block-head">
              <span>用坐标滑块调整 v</span>
              <span className="lab3b-hint lab3b-inline-hint">
                v = c₁b₁ + c₂b₂
              </span>
            </div>
            <label className="lab3b-slider">
              <span className="lab3b-slider-head">
                c₁ = <strong className="lab3b-num">{coordinates ? nice(coordinates[0]) : '—'}</strong>
              </span>
              <input
                type="range"
                className="lab-range"
                min={-sliderBound}
                max={sliderBound}
                step={0.25}
                value={coordinates ? coordinates[0] : 0}
                disabled={!slidersEnabled}
                aria-label={
                  coordinates
                    ? `自定义基坐标 c₁，当前 ${nice(coordinates[0])}`
                    : '自定义基坐标 c₁，当前不可用'
                }
                onChange={(event) => setCoordinate(0, Number(event.target.value))}
              />
            </label>
            <label className="lab3b-slider">
              <span className="lab3b-slider-head">
                c₂ = <strong className="lab3b-num">{coordinates ? nice(coordinates[1]) : '—'}</strong>
              </span>
              <input
                type="range"
                className="lab-range"
                min={-sliderBound}
                max={sliderBound}
                step={0.25}
                value={coordinates ? coordinates[1] : 0}
                disabled={!slidersEnabled}
                aria-label={
                  coordinates
                    ? `自定义基坐标 c₂，当前 ${nice(coordinates[1])}`
                    : '自定义基坐标 c₂，当前不可用'
                }
                onChange={(event) => setCoordinate(1, Number(event.target.value))}
              />
            </label>
            <p className="lab3b-hint">
              {slidersEnabled
                ? '拖动滑块等于改变 (c₁,c₂)。v 随之移动，第三列的数字会同步更新；调整 b₁、b₂、v 的格子也会反算坐标。'
                : 'b₁、b₂ 不是基，坐标不唯一或不存在，滑块暂不可用。先切换到线性无关的两个向量（如“标准基 e₁,e₂”预设）。'}
            </p>
          </div>

          <div className="lab3b-callout">
            <strong>坐标 ≠ 分量：</strong>标准基下的坐标就是 v 的分量；换一组基后，坐标是 v
            在这组基下的<strong>线性表示系数</strong>，一般不再等于分量。基不同，同一向量的坐标就不同。
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
