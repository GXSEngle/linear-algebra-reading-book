/**
 * 图 3.2 — 二维、三维向量的几何意义，以及加法与数乘。
 *
 * 左：a = (2, 1)，b = (1, 2)，a + b = (3, 3)，平行四边形法则。
 * 中：a = (2, 1)，2a = (4, 2)，−a = (−2, −1)：数乘只改变“沿 a 方向走多远”，
 *     系数为正同向、为负反向；a、2a、−a 始终在同一条过原点的直线上。
 * 右：三维向量 P(2, 1, 1)：先沿 x₁ 方向走 2、沿 x₂ 方向走 1，再沿 x₃ 方向走 1。
 * 图中所有坐标与屏幕上得位置都按同一组基方向换算，算式在正文图注与例题中复核。
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const eyebrow = {
  fontFamily: 'var(--font-sans)',
  fontSize: '9.5px',
  letterSpacing: '1.4px',
  fontWeight: 600,
} as const;
const captionText = {
  fontFamily: 'var(--font-sans)',
  fontSize: '10.5px',
  fill: 'var(--ink-soft)',
} as const;

const O1 = { x: 100, y: 338 };
const O2 = { x: 360, y: 338 };
const O3 = { x: 660, y: 310 };
const U = 38;
const U2 = 36;
const U3 = 36;
const Z3 = 40;

const p2 = (o: { x: number; y: number }, x: number, y: number) => ({
  x: o.x + x * U,
  y: o.y - y * U,
});
const p2b = (o: { x: number; y: number }, x: number, y: number) => ({
  x: o.x + x * U2,
  y: o.y - y * U2,
});
const p3 = (x: number, y: number, z: number) => ({
  x: O3.x + x * U3 - y * U3,
  y: O3.y + x * 16 + y * 16 - z * Z3,
});

export function VectorGeometryFigure() {
  const a1 = p2(O1, 2, 1);
  const b1 = p2(O1, 1, 2);
  const sum1 = p2(O1, 3, 3);
  const a2 = p2b(O2, 2, 1);
  const twoA = p2b(O2, 4, 2);
  const negA = p2b(O2, -2, -1);
  const P = p3(2, 1, 1);
  const X = p3(2, 0, 0);
  const Y = p3(0, 1, 0);
  const plane = p3(2, 1, 0);

  const grid1X = [-1, 0, 1, 2, 3, 4].map((k) => O1.x + k * U);
  const grid1Y = [0, 1, 2, 3, 4].map((k) => O1.y - k * U);
  const grid2X = [-2, -1, 0, 1, 2, 3, 4].map((k) => O2.x + k * U2);
  const grid2Y = [0, 1, 2, 3, 4].map((k) => O2.y - k * U2);

  return (
    <svg
      viewBox="0 0 790 448"
      role="img"
      aria-labelledby="ch3-s1-fig-title ch3-s1-fig-desc"
    >
      <title id="ch3-s1-fig-title">二维、三维向量与加法、数乘的几何意义</title>
      <desc id="ch3-s1-fig-desc">
        左图：a 等于 (2,1)，b 等于 (1,2)，以 OA、OB 为邻边作平行四边形，对角线是 a 加 b 等于 (3,3)。
        中图：a 等于 (2,1)，2a 等于 (4,2)，负 a 等于 (−2,−1)，说明数乘只改变沿 a 方向的距离，系数为负时方向相反，三点与原点共线。
        右图：三维坐标系中的点 P(2,1,1)，从原点沿 x₁ 方向走 2、沿 x₂ 方向走 1、再沿 x₃ 方向走 1 到达 P；虚线标出它在 x₁x₂ 平面上的投影。
      </desc>

      <defs>
        <marker
          id="ch3-s1-arrow-teal"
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
          id="ch3-s1-arrow-rust"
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
          id="ch3-s1-arrow-ink"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-soft)" />
        </marker>
        <marker
          id="ch3-s1-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
        </marker>
        <clipPath id="ch3-s1-clip-1">
          <rect x="38" y="180" width="224" height="226" />
        </clipPath>
        <clipPath id="ch3-s1-clip-2">
          <rect x="270" y="180" width="258" height="226" />
        </clipPath>
      </defs>

      {/* ---------- 左：二维加法 ---------- */}
      <text x="30" y="30" fill="var(--rust)" style={eyebrow}>
        2D · ADDITION
      </text>
      <text x="30" y="54" fill="var(--ink)" style={display} fontSize="16">
        ① 平行四边形法则
      </text>
      <g clipPath="url(#ch3-s1-clip-1)">
        {grid1X.map((x) => (
          <line
            key={`g1x-${x}`}
            x1={x}
            y1={180}
            x2={x}
            y2={406}
            stroke="var(--hairline)"
            strokeWidth="0.7"
          />
        ))}
        {grid1Y.map((y) => (
          <line
            key={`g1y-${y}`}
            x1={38}
            y1={y}
            x2={262}
            y2={y}
            stroke="var(--hairline)"
            strokeWidth="0.7"
          />
        ))}
      </g>
      <line x1="38" y1={O1.y} x2="258" y2={O1.y} stroke="var(--ink-muted)" strokeWidth="1" />
      <line x1={O1.x} y1="404" x2={O1.x} y2="184" stroke="var(--ink-muted)" strokeWidth="1" />
      <text x="258" y={O1.y + 15} textAnchor="end" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₁
      </text>
      <text x={O1.x + 10} y="188" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₂
      </text>

      <line
        x1={O1.x}
        y1={O1.y}
        x2={a1.x}
        y2={a1.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s1-arrow-teal)"
      />
      <line
        x1={O1.x}
        y1={O1.y}
        x2={b1.x}
        y2={b1.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s1-arrow-teal)"
      />
      {/* 平行四边形两条对边 */}
      <path
        d={`M ${a1.x} ${a1.y} L ${sum1.x} ${sum1.y} L ${b1.x} ${b1.y}`}
        fill="none"
        stroke="var(--ink-muted)"
        strokeWidth="1.1"
        strokeDasharray="5 4"
      />
      <line
        x1={O1.x}
        y1={O1.y}
        x2={sum1.x}
        y2={sum1.y}
        stroke="var(--rust)"
        strokeWidth="2.4"
        markerEnd="url(#ch3-s1-arrow-rust)"
      />
      <circle cx={O1.x} cy={O1.y} r="2.5" fill="var(--ink)" />
      <text x={a1.x + 6} y={a1.y - 4} style={display} fontSize="14" fill="var(--teal-deep)">
        a
      </text>
      <text x={b1.x - 12} y={b1.y - 8} style={display} fontSize="14" fill="var(--teal-deep)">
        b
      </text>
      <text x={sum1.x + 8} y={sum1.y + 4} style={display} fontSize="14" fill="var(--rust-deep)">
        a+b
      </text>
      <text x="212" y="430" textAnchor="middle" style={captionText}>
        a=(2,1)，b=(1,2)，a+b=(3,3)
      </text>

      {/* ---------- 中：数乘 ---------- */}
      <text x="286" y="30" fill="var(--rust)" style={eyebrow}>
        2D · SCALAR MULTIPLE
      </text>
      <text x="286" y="54" fill="var(--ink)" style={display} fontSize="16">
        ② 数乘：沿直线伸缩
      </text>
      <g clipPath="url(#ch3-s1-clip-2)">
        {grid2X.map((x) => (
          <line
            key={`g2x-${x}`}
            x1={x}
            y1={180}
            x2={x}
            y2={406}
            stroke="var(--hairline)"
            strokeWidth="0.7"
          />
        ))}
        {grid2Y.map((y) => (
          <line
            key={`g2y-${y}`}
            x1={270}
            y1={y}
            x2={528}
            y2={y}
            stroke="var(--hairline)"
            strokeWidth="0.7"
          />
        ))}
      </g>
      <line x1="270" y1={O2.y} x2="524" y2={O2.y} stroke="var(--ink-muted)" strokeWidth="1" />
      <line x1={O2.x} y1="404" x2={O2.x} y2="184" stroke="var(--ink-muted)" strokeWidth="1" />
      <text x="524" y={O2.y + 15} textAnchor="end" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₁
      </text>
      <text x={O2.x + 10} y="188" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₂
      </text>

      {/* 过原点、方向为 a 的直线 */}
      <line
        x1={negA.x - 28}
        y1={negA.y + 14}
        x2={twoA.x + 28}
        y2={twoA.y - 14}
        stroke="var(--ink-faint)"
        strokeWidth="1"
        strokeDasharray="6 5"
      />
      <line
        x1={O2.x}
        y1={O2.y}
        x2={a2.x}
        y2={a2.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s1-arrow-teal)"
      />
      <line
        x1={O2.x}
        y1={O2.y}
        x2={twoA.x}
        y2={twoA.y}
        stroke="var(--rust)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s1-arrow-rust)"
      />
      <line
        x1={O2.x}
        y1={O2.y}
        x2={negA.x}
        y2={negA.y}
        stroke="var(--ink-muted)"
        strokeWidth="1.8"
        markerEnd="url(#ch3-s1-arrow-muted)"
      />
      <circle cx={O2.x} cy={O2.y} r="2.5" fill="var(--ink)" />
      <text x={a2.x + 7} y={a2.y + 14} style={display} fontSize="14" fill="var(--teal-deep)">
        a
      </text>
      <text x={twoA.x + 8} y={twoA.y - 6} style={display} fontSize="14" fill="var(--rust-deep)">
        2a
      </text>
      <text x={negA.x - 4} y={negA.y + 18} textAnchor="end" style={display} fontSize="14" fill="var(--ink-muted)">
        −a
      </text>
      <text x="399" y="430" textAnchor="middle" style={captionText}>
        a=(2,1)，2a=(4,2)，−a=(−2,−1)
      </text>

      {/* ---------- 右：三维坐标 ---------- */}
      <text x="548" y="30" fill="var(--rust)" style={eyebrow}>
        3D · COORDINATES
      </text>
      <text x="548" y="54" fill="var(--ink)" style={display} fontSize="16">
        ③ 三个坐标分量
      </text>
      <line
        x1={O3.x}
        y1={O3.y}
        x2={O3.x}
        y2={O3.y - 3 * Z3}
        stroke="var(--ink-muted)"
        strokeWidth="1"
      />
      {/* x₁ 轴与 x₂ 轴（斜投影） */}
      <line
        x1={O3.x}
        y1={O3.y}
        x2={O3.x + 3 * U3}
        y2={O3.y + 3 * 16}
        stroke="var(--ink-muted)"
        strokeWidth="1"
      />
      <line
        x1={O3.x}
        y1={O3.y}
        x2={O3.x - 3 * U3}
        y2={O3.y + 3 * 16}
        stroke="var(--ink-muted)"
        strokeWidth="1"
      />
      <text x={O3.x + 3 * U3 + 8} y={O3.y + 3 * 16 + 6} style={sans} fontSize="10" fill="var(--ink-muted)">
        x₁
      </text>
      <text x={O3.x - 3 * U3 - 18} y={O3.y + 3 * 16 + 6} style={sans} fontSize="10" fill="var(--ink-muted)">
        x₂
      </text>
      <text x={O3.x - 2} y={O3.y - 3 * Z3 - 10} textAnchor="end" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₃
      </text>
      <text x={O3.x - 9} y={O3.y + 15} textAnchor="end" style={display} fontSize="12" fill="var(--ink-soft)">
        O
      </text>

      {/* x₁x₂ 平面上的坐标辅助线 */}
      <path
        d={`M ${Y.x} ${Y.y} L ${plane.x} ${plane.y} L ${X.x} ${X.y}`}
        fill="none"
        stroke="var(--ink-faint)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <line
        x1={plane.x}
        y1={plane.y}
        x2={P.x}
        y2={P.y}
        stroke="var(--ink-faint)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <line
        x1={O3.x}
        y1={O3.y}
        x2={P.x}
        y2={P.y}
        stroke="var(--rust)"
        strokeWidth="2.4"
        markerEnd="url(#ch3-s1-arrow-rust)"
      />
      <circle cx={O3.x} cy={O3.y} r="2.5" fill="var(--ink)" />
      <circle cx={P.x} cy={P.y} r="2.8" fill="var(--rust)" />
      <text x={P.x + 10} y={P.y - 6} style={display} fontSize="14" fill="var(--rust-deep)">
        P(2,1,1)
      </text>
      <text x={X.x + 6} y={X.y + 15} style={sans} fontSize="9.5" fill="var(--ink-muted)">
        x₁=2
      </text>
      <text x={Y.x - 36} y={Y.y - 6} style={sans} fontSize="9.5" fill="var(--ink-muted)">
        x₂=1
      </text>
      <text x={plane.x - 8} y={plane.y + 14} textAnchor="end" style={sans} fontSize="9.5" fill="var(--ink-muted)">
        投影 (2,1,0)
      </text>
      <text x="665" y="430" textAnchor="middle" style={captionText}>
        OP = 2e₁ + e₂ + e₃
      </text>
    </svg>
  );
}
