/**
 * 图 3.6 — 从向量组到列矩阵，再到行最简形的主元列。
 *
 * 图中数据与例 3.16 完全一致：
 *   α1=(1,1,0)^T, α2=(1,0,1)^T, α3=(1,2,-1)^T,
 *   α4=(0,1,1)^T, α5=(3,0,1)^T.
 * 以它们为列作行变换，主元列为第 1、2、4 列，对应原向量组的
 * 一个极大无关组 {α1, α2, α4}，秩为 3；其余两列的表示系数可在
 * 行最简形中直接读出：α3=2α1−α2，α5=α1+2α2−α4。
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

function fmtCell(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

function MiniMatrix({
  values,
  x,
  y,
  cell = 30,
  highlightCols = [],
  colLabels,
}: {
  values: number[][];
  x: number;
  y: number;
  cell?: number;
  highlightCols?: number[];
  colLabels?: string[];
}) {
  const rows = values.length;
  const cols = values[0].length;
  const width = cols * cell;
  const height = rows * cell;

  return (
    <g>
      {highlightCols.map((col) => (
        <rect
          key={`highlight-${col}`}
          x={x + col * cell}
          y={y - 2}
          width={cell}
          height={height + 4}
          fill="rgba(15,95,90,0.08)"
        />
      ))}
      {colLabels?.map((label, col) => (
        <text
          key={`label-${col}`}
          x={x + col * cell + cell / 2}
          y={y - 11}
          textAnchor="middle"
          style={display}
          fontSize="13"
          fill={highlightCols.includes(col) ? 'var(--teal-deep)' : 'var(--ink-muted)'}
        >
          {label}
        </text>
      ))}
      <path
        d={`M ${x - 6} ${y - 5} L ${x - 12} ${y - 5} L ${x - 12} ${y + height + 5} L ${x - 6} ${y + height + 5}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      <path
        d={`M ${x + width + 6} ${y - 5} L ${x + width + 12} ${y - 5} L ${x + width + 12} ${y + height + 5} L ${x + width + 6} ${y + height + 5}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.3"
      />
      {values.map((row, rowIndex) =>
        row.map((value, colIndex) => (
          <text
            key={`${rowIndex}-${colIndex}`}
            x={x + colIndex * cell + cell / 2}
            y={y + rowIndex * cell + cell / 2 + 5}
            textAnchor="middle"
            style={mono}
            fontSize="14"
            fill={
              highlightCols.includes(colIndex) ? 'var(--ink)' : 'var(--ink-soft)'
            }
            fontWeight={highlightCols.includes(colIndex) ? 600 : 400}
          >
            {fmtCell(value)}
          </text>
        )),
      )}
    </g>
  );
}

function MiniVector({
  values,
  x,
  y,
  cell = 20,
  label,
  highlight,
}: {
  values: number[];
  x: number;
  y: number;
  cell?: number;
  label: string;
  highlight?: boolean;
}) {
  const width = 30;
  const height = values.length * cell;
  const center = x + width / 2;

  return (
    <g>
      {highlight ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={width + 8}
          height={height + 8}
          rx={2}
          fill="rgba(15,95,90,0.08)"
        />
      ) : null}
      <text
        x={center}
        y={y - 12}
        textAnchor="middle"
        style={display}
        fontSize="13"
        fill={highlight ? 'var(--teal-deep)' : 'var(--ink-muted)'}
      >
        {label}
      </text>
      <path
        d={`M ${x - 1} ${y - 4} L ${x - 7} ${y - 4} L ${x - 7} ${y + height + 4} L ${x - 1} ${y + height + 4}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.2"
      />
      <path
        d={`M ${x + width + 1} ${y - 4} L ${x + width + 7} ${y - 4} L ${x + width + 7} ${y + height + 4} L ${x + width + 1} ${y + height + 4}`}
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.2"
      />
      {values.map((value, index) => (
        <text
          key={index}
          x={center}
          y={y + index * cell + cell / 2 + 4}
          textAnchor="middle"
          style={mono}
          fontSize="12"
          fill={highlight ? 'var(--ink)' : 'var(--ink-soft)'}
          fontWeight={highlight ? 600 : 400}
        >
          {fmtCell(value)}
        </text>
      ))}
    </g>
  );
}

function FlowArrow({
  x1,
  x2,
  label,
}: {
  x1: number;
  x2: number;
  label?: string;
}) {
  const middle = (x1 + x2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={183}
        x2={x2}
        y2={183}
        stroke="var(--teal)"
        strokeWidth="1.6"
        markerEnd="url(#ch3-s3-flow-arrow)"
      />
      {label ? (
        <text
          x={middle}
          y={167}
          textAnchor="middle"
          style={sans}
          fontSize="9.5"
          fill="var(--teal-deep)"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function VectorRankFlowFigure() {
  return (
    <svg
      viewBox="0 0 860 380"
      role="img"
      aria-label="从向量组到列矩阵再到行最简形：向量组 α1 到 α5 按列排成矩阵 A，只作初等行变换得到行最简形 R。R 的主元列为第 1、2、4 列，对应原向量组中的 α1、α2、α4，它们构成一个极大无关组，秩为 3。第 3、5 列为自由列，其系数读出 α3=2α1−α2 与 α5=α1+2α2−α4。"
    >
      <defs>
        <marker
          id="ch3-s3-flow-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
      </defs>

      <text
        x={34}
        y={28}
        style={sans}
        fontSize="10"
        letterSpacing="1.6"
        fill="var(--rust)"
        fontWeight="600"
      >
        VECTOR GROUP → COLUMN MATRIX → RREF
      </text>
      <text x={34} y={56} style={display} fontSize="20" fill="var(--ink)">
        从向量组到主元列：极大无关组与秩
      </text>

      <text x={34} y={96} style={sans} fontSize="12" fill="var(--ink-muted)">
        ① 向量组
      </text>
      <text x={268} y={96} style={sans} fontSize="12" fill="var(--ink-muted)">
        ② 按列排成矩阵 A
      </text>
      <text x={476} y={96} style={sans} fontSize="12" fill="var(--ink-muted)">
        ③ 作行变换得 R
      </text>
      <text x={684} y={96} style={sans} fontSize="12" fill="var(--ink-muted)">
        ④ 读出主元列
      </text>

      <MiniVector values={[1, 1, 0]} x={34} y={153} label="α₁" highlight />
      <MiniVector values={[1, 0, 1]} x={68} y={153} label="α₂" highlight />
      <MiniVector values={[1, 2, -1]} x={102} y={153} label="α₃" />
      <MiniVector values={[0, 1, 1]} x={136} y={153} label="α₄" highlight />
      <MiniVector values={[3, 0, 1]} x={170} y={153} label="α₅" />

      <FlowArrow x1={214} x2={250} label="排成列" />

      <MiniMatrix
        values={[
          [1, 1, 1, 0, 3],
          [1, 0, 2, 1, 0],
          [0, 1, -1, 1, 1],
        ]}
        x={268}
        y={138}
        highlightCols={[0, 1, 3]}
        colLabels={['α₁', 'α₂', 'α₃', 'α₄', 'α₅']}
      />

      <FlowArrow x1={436} x2={466} label="RREF" />

      <MiniMatrix
        values={[
          [1, 0, 2, 0, 1],
          [0, 1, -1, 0, 2],
          [0, 0, 0, 1, -1],
        ]}
        x={476}
        y={138}
        highlightCols={[0, 1, 3]}
        colLabels={['1', '2', '3', '4', '5']}
      />

      <FlowArrow x1={644} x2={674} />

      <text x={684} y={138} style={sans} fontSize="10.5" fill="var(--ink-muted)">
        主元列标号
      </text>
      <text x={684} y={170} style={mono} fontSize="23" fill="var(--teal-deep)">
        j = 1, 2, 4
      </text>
      <text x={684} y={202} style={mono} fontSize="20" fill="var(--ink)">
        秩 = 3
      </text>
      <text x={684} y={226} style={sans} fontSize="11.5" fill="var(--teal-deep)">
        → 原组 α₁, α₂, α₄
      </text>

      <line x1={34} y1={250} x2={826} y2={250} stroke="var(--hairline)" />

      <text x={34} y={276} style={sans} fontSize="11.5" fill="var(--ink-soft)">
        主元列 1,2,4 对应原向量组中的 α₁, α₂, α₄，它们构成一个极大无关组；秩 = 主元列个数 = 3。
      </text>
      <text x={34} y={302} style={sans} fontSize="11.5" fill="var(--ink-soft)">
        自由列（第 3、5 列）的系数读自 R：α₃ = 2α₁ − α₂，α₅ = α₁ + 2α₂ − α₄。
      </text>
      <text x={34} y={328} style={sans} fontSize="11.5" fill="var(--ink-soft)">
        注意：R 的主元列是 e₁, e₂, e₃，不是 α₁, α₂, α₄；极大无关组要回到原向量组，取对应列标号的向量。
      </text>
      <text x={34} y={354} style={sans} fontSize="11.5" fill="var(--ink-muted)">
        只作行变换时，列向量本身会改变，但列之间的线性关系不变。
      </text>
    </svg>
  );
}
