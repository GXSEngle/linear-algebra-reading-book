import { useMemo, useState } from 'react';
import { LabFrame } from './LabFrame';
import { MatrixEditor } from './MatrixEditor';
import { M } from '@/components/ui/Tex';
import { fmt, type Matrix } from '@/lib/math';
import {
  areLinearlyIndependent,
  coordinatesInBasis,
  dependenceRelation,
  matrixToVectors,
  rankOfVectors,
  rref,
  type Vector,
} from '@/lib/vectors';
import './labs-3b.css';

type PresetId = 'rank3' | 'rank2' | 'planar' | 'zero';
type ShapeKey = '2-3' | '2-4' | '2-5' | '3-3' | '3-4' | '3-5';

const ROW_NAMES = ['x', 'y', 'z'];
const SUBS = ['₁', '₂', '₃', '₄', '₅'];
const DIMS = [2, 3] as const;
const COUNTS = [3, 4, 5] as const;

/** Deterministic starting vector group for every supported shape. */
const SHAPE_DEFAULTS: Record<ShapeKey, Matrix> = {
  '2-3': [
    [1, 0, 1],
    [0, 1, 1],
  ],
  '2-4': [
    [1, 0, 1, 2],
    [0, 1, 1, 1],
  ],
  '2-5': [
    [1, 0, 1, 2, 1],
    [0, 1, 1, 1, 2],
  ],
  '3-3': [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ],
  '3-4': [
    [1, 0, 0, 1],
    [0, 1, 0, 1],
    [0, 0, 1, 0],
  ],
  '3-5': [
    [1, 0, 0, 1, 1],
    [0, 1, 0, 1, 1],
    [0, 0, 1, 0, 1],
  ],
};

const DEFAULT_PRESET: PresetId = 'rank3';

const PRESETS: Array<{ id: PresetId; label: string; matrix: Matrix }> = [
  { id: 'rank3', label: '3 维 5 个（秩 3）', matrix: SHAPE_DEFAULTS['3-5'] },
  { id: 'rank2', label: '4 个 3 维（秩 2）', matrix: [[1, 0, 1, 2], [0, 1, 1, 1], [0, 0, 0, 0]] },
  { id: 'planar', label: '4 个 2 维（必相关）', matrix: SHAPE_DEFAULTS['2-4'] },
  { id: 'zero', label: '含零向量', matrix: [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 0, 0]] },
];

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

/** "2·α₁ − α₃" (or "0" when every coefficient is zero). */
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
  colLabels?: string[];
  rowLabels?: string[];
  pivotCols?: number[];
  cellClass?: (row: number, col: number) => string;
}

/** Compact read-only matrix used for the RREF of the vector group. */
function StaticMatrix({
  matrix,
  name,
  colLabels,
  rowLabels,
  pivotCols = [],
  cellClass,
}: StaticMatrixProps) {
  const cols = matrix[0]?.length ?? 0;
  const desc = matrix
    .map((row) => row.map((value) => nice(value)).join(' '))
    .join('；');
  const template = `${rowLabels ? '20px ' : ''}repeat(${cols}, minmax(28px, 1fr))`;
  return (
    <div className="lab3b-matwrap">
      <div
        className="lab3b-mat"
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
            <div key={r} className="lab3b-mat-row" style={{ gridTemplateColumns: template }}>
              {rowLabels ? (
                <span className="lab3b-mat-rowlabel" aria-hidden="true">
                  {rowLabels[r]}
                </span>
              ) : null}
              {row.map((value, c) => (
                <span
                  key={`${r}-${c}`}
                  className={`lab3b-mat-cell${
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

export function MaxIndependentLab() {
  const [matrix, setMatrix] = useState<Matrix>(() => clone(SHAPE_DEFAULTS['3-5']));
  const [preset, setPreset] = useState<PresetId | 'custom'>(DEFAULT_PRESET);
  const [selected, setSelected] = useState<number[]>([]);
  const [revealStep, setRevealStep] = useState(0);

  const rows = matrix.length;
  const cols = matrix[0].length;
  const rowLabels = ROW_NAMES.slice(0, rows);
  const vectors = useMemo(() => matrixToVectors(matrix, true), [matrix]);
  const labels = vectors.map((_, index) => alphaLabel(index));

  const fullReduced = useMemo(() => rref(matrix), [matrix]);
  const fullRank = fullReduced.rank;
  const pivots = fullReduced.pivots;

  const selectedVectors = selected.map((index) => vectors[index]);
  const selectedLabels = selected.map((index) => alphaLabel(index));
  const selectedRank = rankOfVectors(selectedVectors);
  const hasSelection = selected.length > 0;
  const independent = hasSelection && selectedRank === selected.length;
  const relation = useMemo(
    () => dependenceRelation(selectedVectors),
    // selectedVectors is derived from selected + vectors; these are the real inputs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selected, vectors],
  );

  const checks = useMemo(() => {
    return vectors
      .map((vector, index) => {
        if (selected.includes(index)) return null;
        const stillIndependent = areLinearlyIndependent([...selectedVectors, vector]);
        const coordinates = independent
          ? coordinatesInBasis(vector, selectedVectors)
          : null;
        return { index, stillIndependent, coordinates };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
    // selectedVectors is covered by selected + vectors.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, vectors, independent]);

  const canStillAdd = checks.some((check) => check.stillIndependent);
  const maximal = independent && !canStillAdd;
  const shownPivotCols = pivots.slice(0, revealStep);
  const revealedAll = revealStep === fullRank;

  const loadMatrix = (next: Matrix, nextPreset: PresetId | 'custom') => {
    setMatrix(clone(next));
    setPreset(nextPreset);
    setSelected([]);
    setRevealStep(0);
  };

  const loadPreset = (id: PresetId) => {
    const found = PRESETS.find((item) => item.id === id);
    if (found) loadMatrix(found.matrix, id);
  };

  const loadShape = (nextRows: number, nextCols: number) => {
    loadMatrix(SHAPE_DEFAULTS[shapeKey(nextRows, nextCols)], 'custom');
  };

  const resetAll = () => {
    setMatrix(clone(SHAPE_DEFAULTS['3-5']));
    setPreset(DEFAULT_PRESET);
    setSelected([]);
    setRevealStep(0);
  };

  const handleEdit = (next: Matrix) => {
    setMatrix(next);
    setPreset('custom');
    setSelected([]);
    setRevealStep(0);
  };

  const toggle = (index: number) => {
    setSelected((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index].sort((a, b) => a - b),
    );
  };

  const stepReveal = () => setRevealStep((step) => Math.min(fullRank, step + 1));
  const revealAll = () => setRevealStep(fullRank);
  const hideReveal = () => setRevealStep(0);
  const adoptPivots = () => {
    setSelected([...pivots].sort((a, b) => a - b));
    setRevealStep(fullRank);
  };

  const candidateHint = !hasSelection
    ? '点选下面的向量组成候选组。候选组先要线性无关，才谈得上极大。'
    : independent
      ? maximal
        ? `候选组有 ${selected.length} 个线性无关向量；每个未选向量加入后都会相关，因此它是一个极大无关组。`
        : `候选组秩 ${selectedRank} < 整体秩 ${fullRank}，还可以再加入无关向量，所以还不极大。`
      : `候选组秩 ${selectedRank} < 候选组个数 ${selected.length}：候选组线性相关，其中有冗余向量。`;

  return (
    <LabFrame
      experiment="3.5"
      title="极大线性无关组：在向量组里找出“不多余”的那几个"
      subtitle={
        <>
          给定一组向量，点选子集并实时检查它是否线性无关、是否已经极大；再用行最简形 RREF
          的主元列找出一个极大无关组，并尝试把其余向量由它线性表示。
        </>
      }
      observation={
        <>
          <p>
            在默认向量组中选 α₁、α₂、α₅：它线性无关吗？是否极大？再选 α₁、α₂、α₃、α₄，看看哪一个向量是“多余”的。比较不同的极大无关组，它们的向量个数为什么相同？
          </p>
          <p>
            点击“下一步”揭示 RREF 的主元列，再把主元列设为候选组，核对它是否正好是极大无关组。试着换一组基（例如取 α₁、α₂、α₅）后，判断“其余向量能由候选组表示”是否仍然成立。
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
            onClick={() => setSelected([])}
            disabled={!hasSelection}
          >
            清空候选组
          </button>
          <button type="button" className="lab-btn" onClick={resetAll}>
            重置
          </button>
        </div>
      </div>

      <div className="lab3b-mi-top">
        <div className="lab3b-mi-editor">
          <div className="lab3b-editor-head">
            <span>给定向量组 → 矩阵 A（每一列是一个向量）</span>
            <span className="lab3b-hint lab3b-inline-hint">可直接改格子</span>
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
              value={matrix}
              onChange={handleEdit}
              ariaLabel="给定向量组矩阵，每列依次是 α₁、α₂、…"
              rowLabels={rowLabels}
              colLabels={labels}
            />
          </div>
          <p className="lab3b-hint lab3b-mt-xs">
            <M>{String.raw`A=(\alpha_1,\alpha_2,\ldots,\alpha_m)`}</M>：行对应坐标分量，列对应向量。
            向量个数 <strong className="lab3b-strong">{cols}</strong>，维数{' '}
            <strong className="lab3b-strong">{rows}</strong>。
          </p>
          <p className="lab3b-hint lab3b-mt-xs">
            行列位置下标与向量编号一致：第 j 列就是 αⱼ。改格子会清空候选组和已揭示的 RREF。
          </p>
        </div>

        <div className="lab3b-mi-summary">
          <div className="lab-stats lab3b-mi-stats">
            <div className="lab-stat">
              <span className="lab-stat-label">整体秩 r(A)</span>
              <span className="lab-stat-value lab-stat-value--teal">{fullRank}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">候选组个数</span>
              <span className="lab-stat-value">{selected.length}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">候选组秩</span>
              <span className="lab-stat-value">{selectedRank}</span>
            </div>
            <div className="lab-stat">
              <span className="lab-stat-label">是否极大？</span>
              <span className={`lab-stat-value lab3b-stat-verdict ${maximal ? 'is-yes' : ''}`}>
                {maximal ? '是' : hasSelection ? '否' : '—'}
              </span>
            </div>
          </div>

          <div className="lab3b-mi-statusline" role="group" aria-label="候选组的状态">
            <span
              className={`lab3b-badge ${
                !hasSelection ? 'is-neutral' : independent ? 'is-ok' : 'is-bad'
              }`}
            >
              {!hasSelection
                ? '尚未选择'
                : independent
                  ? '候选组线性无关'
                  : '候选组线性相关'}
            </span>
            <span className={`lab3b-badge ${maximal ? 'is-ok' : 'is-neutral'}`}>
              {maximal ? '已经是极大无关组' : '尚未极大'}
            </span>
          </div>

          <p className="lab3b-picked">
            <span className="lab3b-picked-label">候选组：</span>
            {hasSelection ? selectedLabels.join('、') : '（空）'}
          </p>
          <p className="lab3b-hint">{candidateHint}</p>

          {hasSelection && !independent && relation.coefficients ? (
            <p className="lab3b-mi-relation">
              <span className="lab3b-relation-key">非零关系：</span>
              {combinationExpr(selectedLabels, relation.coefficients)} = 0
            </p>
          ) : null}

          <p className="lab3b-hint lab3b-mi-ranknote">
            {fullRank > 0
              ? `整体秩是 ${fullRank}，所以任何极大无关组都恰有 ${fullRank} 个向量，但极大无关组不一定唯一。`
              : '整体秩为 0：这个向量组全由零向量组成，规定其秩为 0。'}
          </p>
        </div>
      </div>

      <section className="lab3b-section">
        <div className="lab3b-section-head">
          <span className="lab3b-section-no">01</span>
          <h5 className="lab3b-section-title">点选向量，组成候选组</h5>
          <span className="lab3b-section-tail">
            已选 {selected.length} / {cols}
          </span>
        </div>
        <div className="lab3b-vecgrid" role="group" aria-label="向量列表，点击选择或取消选择">
          {vectors.map((vector, index) => {
            const isSelected = selected.includes(index);
            return (
              <button
                key={index}
                type="button"
                className={`lab3b-vecbtn${isSelected ? ' is-on' : ''}`}
                aria-pressed={isSelected}
                aria-label={`${isSelected ? '取消选择' : '选择'} ${alphaLabel(index)} = ${vecText(
                  vector,
                )}`}
                onClick={() => toggle(index)}
              >
                <span className="lab3b-vec-id">{alphaLabel(index)}</span>
                <span className="lab3b-vec-val">{vecText(vector)}</span>
                <span className="lab3b-vec-mark" aria-hidden="true">
                  {isSelected ? '✓' : ''}
                </span>
              </button>
            );
          })}
        </div>
        <p className="lab3b-hint lab3b-mt-xs">
          点选/取消向量即可；候选组的顺序按列标号从小到大。判定使用候选组本身是否线性无关，以及“再加入任一未选向量是否仍无关”。
        </p>
      </section>

      <section className="lab3b-section">
        <div className="lab3b-section-head">
          <span className="lab3b-section-no">02</span>
          <h5 className="lab3b-section-title">候选组是否极大？其余向量能否表示？</h5>
          <span className="lab3b-section-tail">逐项核对定义</span>
        </div>

        <div className="lab3b-mi-analysis">
          <div className="lab3b-mi-analysis-col">
            <div className="lab3b-block-head">
              <span>再添一个未选向量</span>
              <span className="lab3b-hint lab3b-inline-hint">看会不会变相关</span>
            </div>
            {checks.length === 0 ? (
              <p className="lab3b-hint">
                {hasSelection ? '所有向量都已在候选组中。' : '先选择一个非空候选组。'}
              </p>
            ) : (
              <ul className="lab3b-checklist">
                {checks.map((check) => (
                  <li key={check.index} className="lab3b-checkrow">
                    <span className="lab3b-checkname">加入 {alphaLabel(check.index)}</span>
                    <span
                      className={`lab3b-badge ${check.stillIndependent ? 'is-ok' : 'is-neutral'}`}
                    >
                      {check.stillIndependent ? '仍线性无关' : '变为线性相关'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="lab3b-hint lab3b-mt-xs">
              {!hasSelection
                ? '候选组为空时先不判定极大性。'
                : !independent
                  ? '候选组已经线性相关；删去其中的冗余向量后再检查。'
                  : maximal
                    ? '每个未选向量加入后都相关，所以候选组已经极大。'
                    : '还有未选向量加入后仍无关，候选组还可以扩大。'}
            </p>
          </div>

          <div className="lab3b-mi-analysis-col">
            <div className="lab3b-block-head">
              <span>其余向量由候选组表示</span>
              <span className="lab3b-hint lab3b-inline-hint">系数唯一时才有意义</span>
            </div>
            {checks.length === 0 ? (
              <p className="lab3b-hint">
                {hasSelection ? '没有未选向量需要表示。' : '先选择一个非空候选组。'}
              </p>
            ) : !hasSelection ? (
              <p className="lab3b-hint">尚未选择候选组，无法求表示系数。</p>
            ) : !independent ? (
              <p className="lab3b-hint">
                候选组线性相关，表示系数不唯一，暂时不能作为“基”来读坐标；请先删去冗余向量。
              </p>
            ) : (
              <ul className="lab3b-checklist">
                {checks.map((check) => (
                  <li key={check.index} className="lab3b-reprow">
                    <span className="lab3b-repname">{alphaLabel(check.index)}</span>
                    {check.coordinates?.ok && check.coordinates.coordinates ? (
                      <span className="lab3b-repexpr">
                        = {combinationExpr(selectedLabels, check.coordinates.coordinates)}
                      </span>
                    ) : (
                      <span className="lab3b-repexpr lab3b-repexpr--none">
                        不能由候选组线性表示（不在它的张成空间中）
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <p className="lab3b-hint lab3b-mt-xs">
              当候选组是极大无关组时，原向量组的每个向量都能由它表示，并且表示系数唯一。此时候选组与原向量组等价。
            </p>
          </div>
        </div>
      </section>

      <section className="lab3b-section">
        <div className="lab3b-section-head">
          <span className="lab3b-section-no">03</span>
          <h5 className="lab3b-section-title">按主元列找极大无关组</h5>
          <span className="lab3b-section-tail">RREF 主元列</span>
        </div>
        <p className="lab3b-hint lab3b-mi-method">
          把 α₁,…,αₘ 作为列排成矩阵 A，做初等行变换化到行最简形 RREF。每个主元所在的列（第 j
          列）对应的原向量 αⱼ 放在一起，就构成原向量组的一个极大无关组。注意：看的是<strong>列标号</strong>，不是主元自身的数值。
        </p>

        <div className="lab3b-pivot-actions">
          <button
            type="button"
            className="lab-btn"
            onClick={stepReveal}
            disabled={revealedAll}
          >
            {fullRank === 0
              ? '没有主元'
              : revealStep === 0
                ? '下一步：揭示 RREF'
                : revealedAll
                  ? '已揭示全部主元'
                  : `下一步：揭示第 ${revealStep + 1} 个主元`}
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={revealAll}
            disabled={revealedAll || fullRank === 0}
          >
            全部揭示
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={hideReveal}
            disabled={revealStep === 0}
          >
            隐藏
          </button>
          <button
            type="button"
            className="lab-btn lab-btn--primary"
            onClick={adoptPivots}
            disabled={!revealedAll || fullRank === 0}
            title="把 RREF 的主元列对应的原向量设为候选组"
          >
            把主元列设为候选组
          </button>
        </div>

        <div className="lab3b-pivot-status">
          <span>
            已揭示主元列：
            {shownPivotCols.length > 0
              ? shownPivotCols.map((col) => alphaLabel(col)).join('、')
              : '（尚未揭示）'}
          </span>
          <span className="lab3b-pivot-count">
            整体秩 <strong className="lab3b-num">{fullRank}</strong>
          </span>
        </div>

        {revealStep > 0 ? (
          <div className="lab3b-pivot-panel">
            <div className="lab3b-scroll">
              <StaticMatrix
                matrix={fullReduced.matrix}
                name="向量组矩阵的行最简形"
                colLabels={labels}
                pivotCols={shownPivotCols}
                cellClass={(r, c) => (pivots[r] === c && r < revealStep ? 'is-pivot' : '')}
              />
            </div>
            <div className="lab3b-pivot-chips" role="group" aria-label="已揭示的主元列">
              {shownPivotCols.map((col, rowIndex) => (
                <span key={col} className="lab3b-pivot-chip">
                  第 {col + 1} 个主元在第 {col + 1} 列 → {alphaLabel(col)}
                  {rowIndex === shownPivotCols.length - 1 && !revealedAll ? '（新）' : ''}
                </span>
              ))}
            </div>
            <p className="lab3b-hint lab3b-mt-xs">
              {revealedAll
                ? `全部主元已找到。主元列是第 ${pivots.map((col) => col + 1).join('、')} 列，因此 {${pivots
                    .map((col) => alphaLabel(col))
                    .join('、')}} 是一个极大无关组。点“把主元列设为候选组”可直接核对。`
                : '还有主元未揭示。继续点“下一步”，每次只找出下一个主元列。'}
            </p>
          </div>
        ) : (
          <p className="lab3b-hint lab3b-mi-method">
            {fullRank === 0
              ? '整个向量组都是零向量，矩阵没有主元，秩为 0；零向量不能作为极大无关组的成员。'
              : `点击“下一步”后，这里会显示 RREF 并逐个高亮主元。每次揭示一个主元，直到找满 ${fullRank} 个。`}
          </p>
        )}
      </section>
    </LabFrame>
  );
}
