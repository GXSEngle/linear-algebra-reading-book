/**
 * 图 3.4 — 线性相关与线性无关的几何画面（二维）：
 *
 * ① 共线：v₁=(2,1)，v₂=(4,2)=2v₁，有非零关系 2v₁ − v₂ = 0。
 * ② 不共线：v₁=(2,1)，v₂=(−1,2)，只有零系数才能合成零向量。
 * ③ 三个向量：a=(2,0)，b=(0,2)，c=(1,1)=½a+½b，a+b−2c=0；a,b 本身无关。
 * ④ 含零向量：{α, 0} 必相关，因为 0·α+1·0=0；α 本身非零。
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const eyebrow = {
  fontFamily: 'var(--font-sans)',
  fontSize: '9.5px',
  letterSpacing: '1.4px',
  fontWeight: 600,
} as const;
const note = {
  fontFamily: 'var(--font-sans)',
  fontSize: '10.5px',
  fill: 'var(--ink-soft)',
} as const;

const A1 = { x: 160, y: 268 };
const B1 = { x: 570, y: 268 };
const A2 = { x: 160, y: 588 };
const B2 = { x: 570, y: 588 };
const U = 40;

const at = (o: { x: number; y: number }, x: number, y: number) => ({
  x: o.x + x * U,
  y: o.y - y * U,
});

interface GridProps {
  o: { x: number; y: number };
  clipId: string;
  yTop: number;
}

function Grid({ o, clipId, yTop }: GridProps) {
  return (
    <g clipPath={`url(#${clipId})`}>
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => (
        <line
          key={`gx-${k}`}
          x1={o.x + k * U}
          y1={yTop}
          x2={o.x + k * U}
          y2={o.y + 4}
          stroke="var(--hairline)"
          strokeWidth="0.7"
        />
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <line
          key={`gy-${k}`}
          x1={o.x - 3 * U}
          y1={o.y - k * U}
          x2={o.x + 5 * U}
          y2={o.y - k * U}
          stroke="var(--hairline)"
          strokeWidth="0.7"
        />
      ))}
    </g>
  );
}

interface AxesProps {
  o: { x: number; y: number };
  yTop: number;
}

function Axes({ o, yTop }: AxesProps) {
  return (
    <>
      <line x1={o.x - 3 * U} y1={o.y} x2={o.x + 5 * U} y2={o.y} stroke="var(--ink-muted)" strokeWidth="1" />
      <line x1={o.x} y1={yTop} x2={o.x} y2={o.y + 4} stroke="var(--ink-muted)" strokeWidth="1" />
      <text x={o.x + 5 * U - 2} y={o.y + 14} textAnchor="end" style={sans} fontSize="9.5" fill="var(--ink-muted)">
        x₁
      </text>
      <text x={o.x + 8} y={yTop + 8} style={sans} fontSize="9.5" fill="var(--ink-muted)">
        x₂
      </text>
    </>
  );
}

export function DependenceFigure() {
  const v1 = at(A1, 2, 1);
  const v2 = at(A1, 4, 2);
  const w1 = at(B1, 2, 1);
  const w2 = at(B1, -1, 2);
  const a = at(A2, 2, 0);
  const b = at(A2, 0, 2);
  const c = at(A2, 1, 1);
  const sum = at(A2, 2, 2);
  const alpha = at(B2, 2, 1);

  return (
    <svg viewBox="0 0 800 654" role="img" aria-labelledby="ch3-s2a-dep-title ch3-s2a-dep-desc">
      <title id="ch3-s2a-dep-title">二维中线性相关与线性无关的几何对照</title>
      <desc id="ch3-s2a-dep-desc">
        第一幅：向量 v₁ 等于 (2,1)，v₂ 等于 (4,2) 等于 2v₁，两向量共线，线性相关，有非零关系 2v₁ 减 v₂ 等于 0。
        第二幅：v₁ 等于 (2,1)，v₂ 等于 (−1,2) 不共线，线性无关，只有系数都为 0 时组合才是零向量。
        第三幅：a 等于 (2,0)，b 等于 (0,2)，c 等于 (1,1) 等于 ½a 加 ½b，所以 a 加 b 减 2c 等于 0，三者线性相关；但 a、b 本身线性无关。
        第四幅：含零向量的向量组（α 与 0）一定线性相关，因为 0 乘 α 加 1 乘零向量等于零向量。
      </desc>

      <defs>
        <marker
          id="ch3-s2a-dep-arrow-teal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
        <marker
          id="ch3-s2a-dep-arrow-rust"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
        </marker>
        <marker
          id="ch3-s2a-dep-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
        </marker>
        <clipPath id="ch3-s2a-dep-clip-a">
          <rect x="32" y="68" width="354" height="224" />
        </clipPath>
        <clipPath id="ch3-s2a-dep-clip-b">
          <rect x="418" y="68" width="366" height="224" />
        </clipPath>
        <clipPath id="ch3-s2a-dep-clip-c">
          <rect x="32" y="372" width="354" height="226" />
        </clipPath>
        <clipPath id="ch3-s2a-dep-clip-d">
          <rect x="418" y="372" width="366" height="226" />
        </clipPath>
      </defs>

      {/* ================= 第一行 ================= */}
      {/* ① 共线：相关 */}
      <text x="30" y="26" fill="var(--rust)" style={eyebrow}>
        DEPENDENT · COLLINEAR
      </text>
      <text x="30" y="50" fill="var(--ink)" style={display} fontSize="15">
        ① 共线：线性相关
      </text>
      <Grid o={A1} clipId="ch3-s2a-dep-clip-a" yTop={68} />
      <Axes o={A1} yTop={74} />
      <line
        x1={A1.x - 0.9 * 2 * U}
        y1={A1.y + 0.9 * U}
        x2={A1.x + 4.6 * 2 * U}
        y2={A1.y - 4.6 * U}
        stroke="var(--ink-faint)"
        strokeWidth="1"
        strokeDasharray="6 5"
        clipPath="url(#ch3-s2a-dep-clip-a)"
      />
      <line
        x1={A1.x}
        y1={A1.y}
        x2={v1.x}
        y2={v1.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-dep-arrow-teal)"
      />
      <line
        x1={A1.x}
        y1={A1.y}
        x2={v2.x}
        y2={v2.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-dep-arrow-teal)"
      />
      <circle cx={A1.x} cy={A1.y} r="2.5" fill="var(--ink)" />
      <text x={v1.x + 7} y={v1.y + 14} style={display} fontSize="14" fill="var(--teal-deep)">
        v₁
      </text>
      <text x={v2.x + 7} y={v2.y + 4} style={display} fontSize="14" fill="var(--teal-deep)">
        v₂
      </text>
      <text x="210" y="304" textAnchor="middle" style={note}>
        v₂=2v₁，2v₁−v₂=0（非零关系）
      </text>

      {/* ② 不共线：无关 */}
      <text x="418" y="26" fill="var(--rust)" style={eyebrow}>
        INDEPENDENT · NOT COLLINEAR
      </text>
      <text x="418" y="50" fill="var(--ink)" style={display} fontSize="15">
        ② 不共线：线性无关
      </text>
      <Grid o={B1} clipId="ch3-s2a-dep-clip-b" yTop={68} />
      <Axes o={B1} yTop={74} />
      <line
        x1={B1.x}
        y1={B1.y}
        x2={w1.x}
        y2={w1.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-dep-arrow-teal)"
      />
      <line
        x1={B1.x}
        y1={B1.y}
        x2={w2.x}
        y2={w2.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-dep-arrow-teal)"
      />
      <circle cx={B1.x} cy={B1.y} r="2.5" fill="var(--ink)" />
      <text x={w1.x + 7} y={w1.y + 14} style={display} fontSize="14" fill="var(--teal-deep)">
        v₁
      </text>
      <text x={w2.x - 18} y={w2.y - 8} style={display} fontSize="14" fill="var(--teal-deep)">
        v₂
      </text>
      <text x="620" y="304" textAnchor="middle" style={note}>
        k₁v₁+k₂v₂=0 ⇒ k₁=k₂=0
      </text>

      {/* ================= 第二行 ================= */}
      {/* ③ 三个向量：冗余 */}
      <text x="30" y="334" fill="var(--rust)" style={eyebrow}>
        REDUNDANT · THREE VECTORS
      </text>
      <text x="30" y="358" fill="var(--ink)" style={display} fontSize="15">
        ③ 三个向量：出现冗余
      </text>
      <Grid o={A2} clipId="ch3-s2a-dep-clip-c" yTop={376} />
      <Axes o={A2} yTop={382} />
      {/* 由 a、b 张成的平行四边形，对角线到达 a+b = 2c */}
      <path
        d={`M ${a.x} ${a.y} L ${sum.x} ${sum.y} L ${b.x} ${b.y}`}
        fill="none"
        stroke="var(--ink-muted)"
        strokeWidth="1.1"
        strokeDasharray="5 4"
      />
      <line
        x1={A2.x}
        y1={A2.y}
        x2={a.x}
        y2={a.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-dep-arrow-teal)"
      />
      <line
        x1={A2.x}
        y1={A2.y}
        x2={b.x}
        y2={b.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-dep-arrow-teal)"
      />
      <line
        x1={A2.x}
        y1={A2.y}
        x2={c.x}
        y2={c.y}
        stroke="var(--rust)"
        strokeWidth="2.4"
        markerEnd="url(#ch3-s2a-dep-arrow-rust)"
      />
      {/* 2c = a+b 方向的延长虚线 */}
      <line
        x1={c.x}
        y1={c.y}
        x2={sum.x}
        y2={sum.y}
        stroke="var(--rust)"
        strokeWidth="1.1"
        strokeDasharray="4 4"
        opacity="0.65"
      />
      <circle cx={A2.x} cy={A2.y} r="2.5" fill="var(--ink)" />
      <circle cx={sum.x} cy={sum.y} r="2.4" fill="var(--ink-muted)" />
      <text x={a.x + 6} y={a.y + 16} style={display} fontSize="14" fill="var(--teal-deep)">
        a
      </text>
      <text x={b.x - 18} y={b.y - 8} style={display} fontSize="14" fill="var(--teal-deep)">
        b
      </text>
      <text x={c.x + 7} y={c.y - 7} style={display} fontSize="14" fill="var(--rust-deep)">
        c
      </text>
      <text x={sum.x + 8} y={sum.y - 8} style={display} fontSize="13" fill="var(--ink-muted)">
        a+b=2c
      </text>
      <text x="210" y="616" textAnchor="middle" style={note}>
        c=½a+½b，a+b−2c=0；a、b 本身无关
      </text>

      {/* ④ 含零向量：必相关 */}
      <text x="418" y="334" fill="var(--rust)" style={eyebrow}>
        ZERO VECTOR · ALWAYS DEPENDENT
      </text>
      <text x="418" y="358" fill="var(--ink)" style={display} fontSize="15">
        ④ 含零向量：必线性相关
      </text>
      <Grid o={B2} clipId="ch3-s2a-dep-clip-d" yTop={376} />
      <Axes o={B2} yTop={382} />
      <line
        x1={B2.x}
        y1={B2.y}
        x2={alpha.x}
        y2={alpha.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-dep-arrow-teal)"
      />
      <circle cx={B2.x} cy={B2.y} r="4" fill="var(--rust)" />
      <text x={alpha.x + 8} y={alpha.y - 6} style={display} fontSize="14" fill="var(--teal-deep)">
        α
      </text>
      <text x={B2.x - 6} y={B2.y + 19} textAnchor="end" style={display} fontSize="14" fill="var(--rust-deep)">
        0
      </text>
      <text x="620" y="616" textAnchor="middle" style={note}>
        α≠0，但 0·α+1·0=0
      </text>
    </svg>
  );
}
