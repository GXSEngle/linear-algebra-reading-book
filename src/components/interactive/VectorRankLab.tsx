import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import { applyRowOperation, fmt, rank, type Matrix, type RowOperation } from '@/lib/math';
import {
  dependenceRelation,
  isZeroVector,
  linearCombination,
  matrixToVectors,
  rankOfVectors,
  rref,
  type Vector,
} from '@/lib/vectors';
import { parseNumericAnswer } from '@/lib/grading';
import './labs-3b.css';

type PresetId = 'independent' | 'dependent' | 'collinear' | 'zero' | 'moreThanDim';
type ShapeKey = '2-2' | '2-3' | '2-4' | '3-2' | '3-3' | '3-4';
type OpMode = 'swap' | 'scale' | 'add';

interface TimelineEntry {
  matrix: Matrix;
  op: RowOperation | null;
}

const ROW_NAMES = ['x', 'y', 'z'];
const ROW_SUBS = ['₁', '₂', '₃', '₄', '₅'];
const SUBS = ['₁', '₂', '₃', '₄', '₅'];

/** Deterministic starting matrix for each supported shape (rows × columns). */
const SHAPE_DEFAULTS: Record<ShapeKey, Matrix> = {
  '2-2': [
    [1, 1],
    [0, 1],
  ],
  '2-3': [
    [1, 0, 1],
    [0, 1, 1],
  ],
  '2-4': [
    [1, 0, 1, 2],
    [0, 1, 1, 1],
  ],
  '3-2': [
    [1, 1],
    [0, 1],
    [0, 0],
  ],
  '3-3': [
    [1, 0, 1],
    [0, 1, 1],
    [0, 0, 1],
  ],
  '3-4': [
    [1, 0, 1, 2],
    [1, 1, 2, 3],
    [0, 1, 1, 1],
  ],
};

const DEFAULT_PRESET: PresetId = 'dependent';

const PRESETS: Array<{ id: PresetId; label: string; matrix: Matrix }> = [
  { id: 'independent', label: '线性无关', matrix: SHAPE_DEFAULTS['3-3'] },
  { id: 'dependent', label: '线性相关（秩 2）', matrix: SHAPE_DEFAULTS['3-4'] },
  { id: 'collinear', label: '共线（秩 1）', matrix: [[1, 2, -1], [1, 2, -1]] },
  { id: 'zero', label: '含零向量', matrix: [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 0, 0]] },
  { id: 'moreThanDim', label: '4 个 2 维向量', matrix: SHAPE_DEFAULTS['2-4'] },
];

const SCALE_K_PRESETS = [
  { label: '−1', value: -1 },
  { label: '2', value: 2 },
  { label: '1/2', value: 0.5 },
];

const ADD_K_PRESETS = [
  { label: '−2', value: -2 },
  { label: '−1', value: -1 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
];

const DIMS = [2, 3] as const;
const COUNTS = [2, 3, 4] as const;

function clone(matrix: Matrix): Matrix {
  return matrix.map((row) => [...row]);
}

function nice(x: number, digits = 4): string {
  return fmt(x, digits).replace(/^-/, '−');
}

function vecText(v: Vector): string {
  return `(${v.map((x) => nice(x)).join(', ')})`;
}

function shapeKey(rows: number, cols: number): ShapeKey {
  return `${rows}-${cols}` as ShapeKey;
}

function alphaLabel(index: number): string {
  return `α${SUBS[index] ?? String(index + 1)}`;
}

function currentColumnLabel(index: number): string {
  return `α′${SUBS[index] ?? String(index + 1)}`;
}

/** Pretty r-notation, e.g. r₂ ← r₂ − r₁ (subscripts, real minus sign). */
function opLabel(op: RowOperation): string {
  const row = (index: number) => `r${ROW_SUBS[index] ?? String(index + 1)}`;
  if (op.type === 'swap') return `${row(op.i)} ↔ ${row(op.j)}`;
  if (op.type === 'scale') return `${row(op.i)} ← ${nice(op.k)}·${row(op.i)}`;
  const sign = op.k < 0 ? '−' : '+';
  const magnitude = Math.abs(op.k);
  const prefix = Math.abs(magnitude - 1) < 1e-12 ? '' : `${nice(magnitude)}·`;
  return `${row(op.target)} ← ${row(op.target)} ${sign} ${prefix}${row(op.source)}`;
}

/** "−2·α₁ − α₂ + α₄" without the trailing "= 0"; zero terms are omitted. */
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

interface StaticMatrixProps {
  matrix: Matrix;
  name: string;
  label?: ReactNode;
  rowLabels?: string[];
  colLabels?: string[];
  pivotCols?: number[];
  small?: boolean;
  cellClass?: (row: number, col: number) => string;
}

/** Read-only matrix for the current matrix and its RREF. */
function StaticMatrix({
  matrix,
  name,
  label,
  rowLabels,
  colLabels,
  pivotCols = [],
  small = false,
  cellClass,
}: StaticMatrixProps) {
  const cols = matrix[0]?.length ?? 0;
  const desc = matrix
    .map((row) => row.map((value) => nice(value)).join(' '))
    .join('；');
  const template = `${rowLabels ? '20px ' : ''}repeat(${cols}, minmax(28px, 1fr))`;
  return (
    <div className="lab3b-matwrap">
      {label ? <span className="lab3b-mat-label">{label}</span> : null}
      <div
        className={`lab3b-mat${small ? ' lab3b-mat--sm' : ''}`}
        role="img"
        aria-label={`${name}：${desc}${
          pivotCols.length > 0 ? `；主元列为第 ${pivotCols.map((c) => c + 1).join('、')} 列` : ''
        }`}
      >
        <span className="lab3b-mat-bracket" aria-hidden="true" />
        <div className="lab3b-mat-inner">
          {colLabels ? (
            <div
              className="lab3b-mat-head"
              style={{ gridTemplateColumns: template }}
              aria-hidden="true"
            >
              {rowLabels ? <span /> : null}
              {colLabels.map((columnLabel, index) => (
                <span
                  key={columnLabel}
                  className={`lab3b-mat-headcell${
                    pivotCols.includes(index) ? ' is-pivotcol' : ''
                  }`}
                >
                  {columnLabel}
                </span>
              ))}
            </div>
          ) : null}
          {matrix.map((row, r) => (
            <div
              key={r}
              className="lab3b-mat-row"
              style={{ gridTemplateColumns: template }}
            >
              {rowLabels ? (
                <span className="lab3b-mat-rowlabel" aria-hidden="true">
                  {rowLabels[r]}
                </span>
              ) : null}
              {row.map((value, c) => (
                <span
                  key={`${r}-${c}`}
                  className={`lab3b-mat-cell${small ? ' lab3b-mat-cell--sm' : ''}${
                    cellClass ? ` ${cellClass(r, c)}` : ''
                  }`}
                >
                  {nice(value)}
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="lab3b-mat-bracket lab3b-mat-bracket--right" aria-hidden="true" />
      </div>
    </div>
  );
}

function RowSelect({
  label,
  value,
  onChange,
  rows,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  rows: number;
}) {
  return (
    <select
      className="lab-select lab3b-select"
      aria-label={label}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
    >
      {Array.from({ length: rows }, (_, index) => (
        <option key={index} value={index}>
          第 {index + 1} 行
        </option>
      ))}
    </select>
  );
}

export function VectorRankLab() {
  const [timeline, setTimeline] = useState<TimelineEntry[]>(() => [
    { matrix: clone(SHAPE_DEFAULTS['3-4']), op: null },
  ]);
  const [cursor, setCursor] = useState(0);
  const [preset, setPreset] = useState<PresetId | 'custom'>(DEFAULT_PRESET);

  const [mode, setMode] = useState<OpMode>('add');
  const [swapI, setSwapI] = useState(0);
  const [swapJ, setSwapJ] = useState(1);
  const [scaleI, setScaleI] = useState(0);
  const [addTarget, setAddTarget] = useState(1);
  const [addSource, setAddSource] = useState(0);
  const [kDraft, setKDraft] = useState('-1');
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  const logRef = useRef<HTMLDivElement>(null);

  const original = timeline[0].matrix;
  const currentEntry = timeline[cursor];
  const current = currentEntry.matrix;
  const currentOp = currentEntry.op;
  const rows = original.length;
  const cols = original[0].length;
  const currentShape = shapeKey(rows, cols);
  const canUndo = cursor > 0;
  const canRedo = cursor < timeline.length - 1;

  const currentReduced = useMemo(() => rref(current), [current]);
  const currentRank = useMemo(() => rank(current), [current]);
  const originalVectors = useMemo(() => matrixToVectors(original, true), [original]);
  const currentVectors = useMemo(() => matrixToVectors(current, true), [current]);
  const originalRank = useMemo(() => rankOfVectors(originalVectors), [originalVectors]);
  const currentRowRank = useMemo(
    () => rankOfVectors(matrixToVectors(current, false)),
    [current],
  );
  const currentColRank = useMemo(() => rankOfVectors(currentVectors), [currentVectors]);
  const allRanksEqual =
    originalRank === currentRank &&
    currentRank === currentRowRank &&
    currentRank === currentColRank;

  const relation = useMemo(() => dependenceRelation(originalVectors), [originalVectors]);
  const currentRelationCombo = useMemo(() => {
    if (!relation.dependent || !relation.coefficients) return null;
    return linearCombination(currentVectors, relation.coefficients);
  }, [relation, currentVectors]);
  const relationPreserved = currentRelationCombo
    ? isZeroVector(currentRelationCombo, 1e-7)
    : false;

  const pivotCols = currentReduced.pivots;
  const originalLabels = originalVectors.map((_, index) => alphaLabel(index));
  const currentLabels = currentVectors.map((_, index) => currentColumnLabel(index));

  const changedRows = useMemo<number[]>(() => {
    if (!currentOp) return [];
    if (currentOp.type === 'swap') return [currentOp.i, currentOp.j];
    if (currentOp.type === 'scale') return [currentOp.i];
    return [currentOp.target];
  }, [currentOp]);

  const kParsed = useMemo(() => parseNumericAnswer(kDraft), [kDraft]);
  const kValue = kParsed.ok && kParsed.value !== undefined ? kParsed.value : null;

  const { pendingOp, problem } = useMemo<{
    pendingOp: RowOperation | null;
    problem: string | null;
  }>(() => {
    if (mode === 'swap') {
      if (swapI === swapJ) {
        return {
          pendingOp: null,
          problem: '交换两行要选两个不同的行；当前两行相同，矩阵不会变化。',
        };
      }
      return { pendingOp: { type: 'swap', i: swapI, j: swapJ }, problem: null };
    }
    if (mode === 'scale') {
      if (kDraft.trim() === '') {
        return { pendingOp: null, problem: '请输入 k（k 不能为 0）。' };
      }
      if (kValue === null) {
        return {
          pendingOp: null,
          problem: 'k 需要是数字：整数、小数或分数（如 1/2、−3）。',
        };
      }
      if (Math.abs(kValue) < 1e-12) {
        return {
          pendingOp: null,
          problem: 'k 不能为 0：某行乘 0 不是初等行变换，而且会把秩改变。',
        };
      }
      return { pendingOp: { type: 'scale', i: scaleI, k: kValue }, problem: null };
    }
    if (addTarget === addSource) {
      return {
        pendingOp: null,
        problem: '倍加要把一行加到另一行上；目标行与来源行不能相同。',
      };
    }
    if (kDraft.trim() === '') {
      return { pendingOp: null, problem: '请输入 k。' };
    }
    if (kValue === null) {
      return {
        pendingOp: null,
        problem: 'k 需要是数字：整数、小数或分数（如 −2、1/2）。',
      };
    }
    if (Math.abs(kValue) < 1e-12) {
      return {
        pendingOp: null,
        problem: 'k = 0 时目标行不变，不构成有效的倍加操作；请取 k ≠ 0。',
      };
    }
    return {
      pendingOp: { type: 'add', target: addTarget, source: addSource, k: kValue },
      problem: null,
    };
  }, [mode, swapI, swapJ, scaleI, addTarget, addSource, kDraft, kValue]);

  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [cursor, timeline.length]);

  const resetTimeline = (matrix: Matrix) => {
    setTimeline([{ matrix: clone(matrix), op: null }]);
    setCursor(0);
    setRuntimeError(null);
  };

  /** Load a matrix as the new original vector group and reset all controls. */
  const loadMatrix = (matrix: Matrix, nextPreset: PresetId | 'custom') => {
    resetTimeline(matrix);
    setPreset(nextPreset);
    const nextRows = matrix.length;
    setMode('add');
    setSwapI(0);
    setSwapJ(nextRows > 1 ? 1 : 0);
    setScaleI(0);
    setAddTarget(nextRows > 1 ? 1 : 0);
    setAddSource(0);
    setKDraft('-1');
  };

  const loadPreset = (id: PresetId) => {
    const found = PRESETS.find((item) => item.id === id);
    if (found) loadMatrix(found.matrix, id);
  };

  const loadShape = (nextRows: number, nextCols: number) => {
    loadMatrix(SHAPE_DEFAULTS[shapeKey(nextRows, nextCols)], 'custom');
  };

  const resetAll = () => {
    loadPreset(DEFAULT_PRESET);
  };

  const handleEditOriginal = (next: Matrix) => {
    resetTimeline(next);
    setPreset('custom');
  };

  const switchMode = (next: OpMode) => {
    if (next === mode) return;
    setMode(next);
    setRuntimeError(null);
    if (next === 'scale') setKDraft('2');
    if (next === 'add') setKDraft('-1');
  };

  const handleKChange = (text: string) => {
    setKDraft(text);
    setRuntimeError(null);
  };

  const applyOperation = () => {
    if (!pendingOp) return;
    try {
      const next = applyRowOperation(current, pendingOp);
      const nextTimeline: TimelineEntry[] = [
        ...timeline.slice(0, cursor + 1),
        { matrix: next, op: pendingOp },
      ];
      setTimeline(nextTimeline);
      setCursor(nextTimeline.length - 1);
      setRuntimeError(null);
    } catch (error) {
      setRuntimeError(error instanceof Error ? error.message : '行变换无法执行。');
    }
  };

  const undo = () => {
    setCursor((value) => Math.max(0, value - 1));
    setRuntimeError(null);
  };

  const redo = () => {
    setCursor((value) => Math.min(timeline.length - 1, value + 1));
    setRuntimeError(null);
  };

  const handleKKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (pendingOp) applyOperation();
    }
  };

  const entries = timeline.slice(1, cursor + 1);
  const kPresets = mode === 'scale' ? SCALE_K_PRESETS : mode === 'add' ? ADD_K_PRESETS : [];
  const showK = mode !== 'swap';
  const previewLabel = pendingOp ? opLabel(pendingOp) : null;

  const rowLabels = ROW_NAMES.slice(0, rows);
  const colLabels = originalLabels;

  const changedText =
    changedRows.length === 0
      ? null
      : changedRows.length === 1
        ? `第 ${changedRows[0] + 1} 行`
        : `${changedRows.map((rowIndex) => `第 ${rowIndex + 1} 行`).join('、')}`;

  const originalRelationText =
    relation.dependent && relation.coefficients
      ? `${combinationExpr(originalLabels, relation.coefficients)} = 0`
      : null;
  const currentRelationText =
    relation.dependent && relation.coefficients
      ? `${combinationExpr(currentLabels, relation.coefficients)} = ${
          currentRelationCombo ? vecText(currentRelationCombo) : '0'
        }`
      : null;

  return (
    <LabFrame
      experiment="3.4"
      title="向量组的秩：行变换改变了列向量，却留住了秩与列关系"
      subtitle={
        <>
          把 α₁,…,αₘ 作为列排成矩阵 A，对 A 做初等行变换得到 A′。观察列向量本身如何变化，以及
          <strong>列之间的线性关系与秩</strong>为什么始终不变；同时比较向量组秩、矩阵秩、行秩、列秩。
        </>
      }
      observation={
        <>
          <p>
            默认向量组满足 α₄ = 2α₁ + α₂。记下这个关系，然后依次执行 r₂ ← r₂ − r₁ 与
            r₃ ← r₃ − r₂：当前矩阵的列向量变了吗？原来的关系系数还能让新列的线性组合等于 0 吗？四个秩读数变了吗？
          </p>
          <p>
            切换到“4 个 2 维向量”预设：4 个 R² 中的向量必线性相关，矩阵的行秩最多为 2。试着用行变换让主元列变多，能超过
            2 吗？再切换“线性无关”预设，核对四个秩读数是否相等。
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
          <button
            type="button"
            className="lab-btn"
            onClick={undo}
            disabled={!canUndo}
            aria-label="撤销上一步行变换"
          >
            撤销
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={redo}
            disabled={!canRedo}
            aria-label="重做被撤销的行变换"
          >
            重做
          </button>
          <button type="button" className="lab-btn" onClick={resetAll}>
            重置
          </button>
        </div>
      </div>

      <div className="lab3b-rank-top">
        <div className="lab3b-rank-editorcol">
          <div className="lab3b-editor-head">
            <span>原向量组 → 矩阵 A（每一列是一个向量）</span>
            <span className="lab3b-hint lab3b-inline-hint">可直接修改格子，会清空行变换记录</span>
          </div>

          <div className="lab3b-shape-row">
            <span className="lab3b-toolbar-label">维数</span>
            <div className="segmented" role="group" aria-label="向量组的维数">
              {DIMS.map((dim) => (
                <button
                  key={dim}
                  type="button"
                  className={rows === dim ? 'is-active' : ''}
                  aria-pressed={rows === dim}
                  onClick={() => loadShape(dim, cols)}
                >
                  {dim} 维
                </button>
              ))}
            </div>
            <span className="lab3b-toolbar-label">向量个数</span>
            <div className="segmented" role="group" aria-label="向量组所含向量个数">
              {COUNTS.map((count) => (
                <button
                  key={count}
                  type="button"
                  className={cols === count ? 'is-active' : ''}
                  aria-pressed={cols === count}
                  onClick={() => loadShape(rows, count)}
                >
                  {count} 个
                </button>
              ))}
            </div>
          </div>

          <div className="lab3b-editwrap">
            <MatrixEditor
              value={original}
              onChange={handleEditOriginal}
              ariaLabel="原向量组矩阵，每列依次是 α₁、α₂、…"
              rowLabels={rowLabels}
              colLabels={colLabels}
            />
          </div>
          <p className="lab3b-hint lab3b-mt-xs">
            <M>{String.raw`A=(\alpha_1,\alpha_2,\ldots,\alpha_m)`}</M>：行对应坐标分量，列对应向量。
            例如第一列就是 α₁。维数 <strong className="lab3b-strong">{rows}</strong>，向量个数{' '}
            <strong className="lab3b-strong">{cols}</strong>。
          </p>
          <p className="lab3b-hint lab3b-mt-xs">
            行变换只作用于当前矩阵 A′，不会改动这里的原向量组。要换回初始状态可点“重置”。
          </p>
        </div>

        <div className="lab3b-rank-statuscol">
          <div className="lab-stats lab3b-rank-stats">
            <div className="lab-stat">
              <span className="lab-stat-label">原向量组秩</span>
              <span className="lab-stat-value lab-stat-value--teal">{originalRank}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">当前矩阵秩 r(A′)</span>
              <span className="lab-stat-value lab-stat-value--teal">{currentRank}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">当前行秩</span>
              <span className="lab-stat-value">{currentRowRank}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">当前列秩</span>
              <span className="lab-stat-value">{currentColRank}</span>
            </div>
          </div>

          <div className="lab3b-eqline">
            <span>
              <M>{String.raw`r(\alpha_1,\ldots,\alpha_m)`}</M> = <M>{String.raw`r(A')`}</M> = r(A′
              的行向量组) = r(A′ 的列向量组) ={' '}
              <strong className="lab3b-num">{currentRank}</strong>
            </span>
            <span className={`lab3b-badge ${allRanksEqual ? 'is-ok' : 'is-bad'}`}>
              {allRanksEqual ? '✓ 四个秩相等' : '✗ 读数不一致'}
            </span>
          </div>

          <div className="lab3b-current-block">
            <div className="lab3b-block-head">
              <span>当前矩阵 A′（行变换后）</span>
              <span className="lab3b-hint lab3b-inline-hint">
                行变换可逆，所以秩与列关系都不变
              </span>
            </div>
            <div className="lab3b-scroll">
              <StaticMatrix
                matrix={current}
                name="当前矩阵 A′"
                label="A′"
                rowLabels={rowLabels}
                colLabels={colLabels}
                pivotCols={pivotCols}
                cellClass={(r) => (changedRows.includes(r) ? 'is-changed' : '')}
              />
            </div>
            <div className="lab3b-legend">
              <span className="lab3b-legend-item">
                <span className="lab3b-swatch lab3b-swatch--changed" aria-hidden="true" />
                最近一次操作改变的行
              </span>
              <span className="lab3b-legend-item">
                <span className="lab3b-swatch lab3b-swatch--pivotcol" aria-hidden="true" />
                主元列（来自 RREF，反映在原向量组的列标号上）
              </span>
            </div>
            <p className="lab3b-hint lab3b-mt-xs">
              {changedText ? (
                <>
                  本次高亮：<strong className="lab3b-strong">{changedText}</strong>。
                </>
              ) : (
                <>还没有行变换：当前矩阵就是原向量组排成的矩阵。执行一次行变换后，变化的行会亮起来。</>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="lab3b-rank-work">
        <div className="lab3b-ops">
          <div className="lab3b-block-head">
            <span>对当前矩阵做初等行变换</span>
            <span className="lab3b-hint lab3b-inline-hint">三种变换都是可逆的</span>
          </div>
          <div className="lab3b-oprow">
            <div className="segmented lab3b-segmented" role="group" aria-label="选择行变换类型">
              <button
                type="button"
                className={mode === 'swap' ? 'is-active' : ''}
                aria-pressed={mode === 'swap'}
                onClick={() => switchMode('swap')}
              >
                交换两行
              </button>
              <button
                type="button"
                className={mode === 'scale' ? 'is-active' : ''}
                aria-pressed={mode === 'scale'}
                onClick={() => switchMode('scale')}
              >
                某行乘 k
              </button>
              <button
                type="button"
                className={mode === 'add' ? 'is-active' : ''}
                aria-pressed={mode === 'add'}
                onClick={() => switchMode('add')}
              >
                某行加另一行 k 倍
              </button>
            </div>
          </div>

          {mode === 'swap' ? (
            <div className="lab3b-oprow">
              <span className="lab3b-field-label">交换</span>
              <RowSelect label="交换的第一个行号" value={swapI} onChange={setSwapI} rows={rows} />
              <span className="lab3b-field-label">与</span>
              <RowSelect label="交换的第二个行号" value={swapJ} onChange={setSwapJ} rows={rows} />
            </div>
          ) : null}

          {mode === 'scale' ? (
            <div className="lab3b-oprow">
              <span className="lab3b-field-label">把</span>
              <RowSelect label="要倍乘的行" value={scaleI} onChange={setScaleI} rows={rows} />
              <span className="lab3b-field-label">乘 k（k ≠ 0）</span>
            </div>
          ) : null}

          {mode === 'add' ? (
            <div className="lab3b-oprow">
              <span className="lab3b-field-label">把</span>
              <RowSelect
                label="倍加的目标行"
                value={addTarget}
                onChange={setAddTarget}
                rows={rows}
              />
              <span className="lab3b-field-label">加上</span>
              <RowSelect
                label="倍加的来源行"
                value={addSource}
                onChange={setAddSource}
                rows={rows}
              />
              <span className="lab3b-field-label">的 k 倍</span>
            </div>
          ) : null}

          {showK ? (
            <div className="lab3b-oprow">
              <span className="lab3b-field-label">k =</span>
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                className="lab-input lab3b-kinput"
                aria-label={mode === 'scale' ? '倍乘系数 k' : '倍加系数 k'}
                placeholder="k"
                value={kDraft}
                onChange={(event) => handleKChange(event.target.value)}
                onKeyDown={handleKKeyDown}
                aria-invalid={kValue === null || Math.abs(kValue) < 1e-12}
              />
              <div className="lab3b-ksets" role="group" aria-label="k 的常用取值">
                {kPresets.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="lab-btn"
                    aria-pressed={kValue !== null && Math.abs(kValue - item.value) < 1e-12}
                    onClick={() => handleKChange(String(item.value))}
                  >
                    k = {item.label}
                  </button>
                ))}
              </div>
              <span className="lab3b-hint">可输入分数（如 1/2）或负数；k = 0 不执行。</span>
            </div>
          ) : null}

          {problem ? (
            <p className="lab-error lab3b-error" role="alert">
              {problem}
            </p>
          ) : null}
          {runtimeError ? (
            <p className="lab-error lab3b-error" role="alert">
              {runtimeError}
            </p>
          ) : null}

          <div className="lab3b-apply-row">
            <button
              type="button"
              className="lab-btn lab-btn--primary"
              onClick={applyOperation}
              disabled={!pendingOp}
            >
              执行行变换
            </button>
            {previewLabel ? (
              <span className="lab3b-hint">
                将要执行：<strong className="lab3b-op-preview">{previewLabel}</strong>
              </span>
            ) : (
              <span className="lab3b-hint">修正上面的问题后就可以执行。</span>
            )}
          </div>
        </div>

        <div className="lab3b-rref-block">
          <div className="lab3b-block-head">
            <span>行最简形 RREF（目标状态）</span>
            <span className="lab3b-hint lab3b-inline-hint">由 rref(A′) 实时算出</span>
          </div>
          <div className="lab3b-scroll">
            <StaticMatrix
              matrix={currentReduced.matrix}
              name="当前矩阵的行最简形"
              label="RREF"
              rowLabels={rowLabels}
              colLabels={colLabels}
              pivotCols={pivotCols}
              cellClass={(r, c) => (pivotCols[r] === c ? 'is-pivot' : '')}
            />
          </div>
          <div className="lab3b-legend">
            <span className="lab3b-legend-item">
              <span className="lab3b-swatch lab3b-swatch--pivot" aria-hidden="true" />
              主元位置（每行第一个非零元）
            </span>
          </div>
          <p className="lab3b-hint lab3b-mt-xs">
            {pivotCols.length > 0 ? (
              <>
                主元列：第 {pivotCols.map((col) => col + 1).join('、')} 列。主元个数就是矩阵的秩{' '}
                <strong className="lab3b-strong">{currentReduced.rank}</strong>；把当前矩阵化为 RREF
                不影响行秩和列秩。
              </>
            ) : (
              '当前没有主元：矩阵是零矩阵，秩为 0。'
            )}
          </p>
          <p className="lab3b-hint lab3b-mt-xs">
            提示：RREF 的主元列对应原向量组的一个极大无关组，下一实验 3.5 会专门练习这一点。
          </p>
        </div>
      </div>

      <div className="lab3b-log-section">
        <div className="lab3b-block-head">
          <span>操作记录</span>
          <span className="lab3b-hint lab3b-inline-hint">
            {entries.length > 0 ? `已记录 ${entries.length} 步` : '还没有操作'}
            {cursor < timeline.length - 1
              ? `；有 ${timeline.length - 1 - cursor} 步已撤销，可重做`
              : ''}
          </span>
        </div>
        <div className="lab3b-log-scroll" ref={logRef}>
          {entries.length === 0 ? (
            <div className="lab3b-log-empty">
              还没有行变换。选一种操作并点“执行行变换”，每一步都会记录在这里。撤销后可以用“重做”恢复。
            </div>
          ) : (
            <ol className="lab3b-log">
              {entries.map((entry, index) => (
                <li
                  key={index}
                  className={`lab3b-log-item${index === entries.length - 1 ? ' is-latest' : ''}`}
                >
                  <span className="lab3b-log-idx">{index + 1}</span>
                  <span className="lab3b-log-op">{entry.op ? opLabel(entry.op) : '初始矩阵'}</span>
                  <span className="lab3b-log-meta">操作后</span>
                </li>
              ))}
            </ol>
          )}
        </div>
        <p className="lab3b-hint lab3b-mt-xs">
          每一步都是可逆的初等行变换，所以秩始终不变；把矩阵化成行阶梯形后，数非零行就得到秩。
        </p>
      </div>

      <section className="lab3b-section">
        <div className="lab3b-section-head">
          <span className="lab3b-section-no">01</span>
          <h5 className="lab3b-section-title">列向量变了，列关系没有变</h5>
          <span className="lab3b-section-tail">对照原列 αⱼ 与当前列 α′ⱼ</span>
        </div>

        <div className="lab3b-colcompare" role="group" aria-label="原向量组与当前矩阵的列向量对照">
          {originalVectors.map((vector, index) => {
            const currentVector = currentVectors[index];
            const same = vector.every(
              (value, component) => Math.abs(value - currentVector[component]) < 1e-9,
            );
            return (
              <div
                key={index}
                className="lab3b-colpair"
                role="group"
                aria-label={`${alphaLabel(index)}：原 ${vecText(vector)}，当前 ${vecText(
                  currentVector,
                )}`}
              >
                <span className="lab3b-colpair-name">{alphaLabel(index)}</span>
                <span className="lab3b-colpair-vec">{vecText(vector)}</span>
                <span className="lab3b-colpair-arrow" aria-hidden="true">
                  {same ? '=' : '→'}
                </span>
                <span className="lab3b-colpair-vec lab3b-colpair-vec--current">
                  {vecText(currentVector)}
                </span>
              </div>
            );
          })}
        </div>

        {relation.dependent && relation.coefficients ? (
          <div className="lab3b-relation">
            <p className="lab3b-relation-line">
              <span className="lab3b-relation-key">原向量组的关系</span>
              <span className="lab3b-relation-expr">{originalRelationText}</span>
            </p>
            <p className="lab3b-relation-line">
              <span className="lab3b-relation-key">同一组系数作用于当前列</span>
              <span className="lab3b-relation-expr">{currentRelationText}</span>
              <span className={`lab3b-badge ${relationPreserved ? 'is-ok' : 'is-bad'}`}>
                {relationPreserved ? '✓ 关系保持' : '✗ 关系改变'}
              </span>
            </p>
          </div>
        ) : (
          <div className="lab3b-callout">
            <strong>原向量组线性无关：</strong>秩等于向量个数 {cols}，列之间没有非零线性关系。
            行变换不会无中生有地制造关系，因此当前列之间仍然线性无关。
          </div>
        )}

        <div className="lab3b-callout lab3b-mt-sm">
          <strong>为什么？</strong>对 A 做初等行变换，相当于在左边乘可逆矩阵 P：
          <M>{String.raw`A'=PA`}</M>，于是每一列都变成 <M>{String.raw`\alpha'_j=P\alpha_j`}</M>。
          因为 P 可逆，<M>{String.raw`c_1\alpha_1+\cdots+c_m\alpha_m=0`}</M> 当且仅当{' '}
          <M>{String.raw`c_1\alpha'_1+\cdots+c_m\alpha'_m=0`}</M>。所以列向量本身通常变了（例如换行会调换分量次序），但
          <strong>列间关系、列秩、行秩和矩阵的秩都不变</strong>。
        </div>
      </section>
    </LabFrame>
  );
}
