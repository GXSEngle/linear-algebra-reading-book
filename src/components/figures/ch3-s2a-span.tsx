/**
 * 图 3.3 — 两个二维向量的张成，以及目标向量的线性表示。
 *
 * 左：v₁ = (2, 1)，v₂ = (−1, 2) 不共线；t = (1, 3) = v₁ + v₂。
 *     浅色斜格是整数组合 m v₁ + n v₂ 的网格；系数取任意实数时，它们铺满整个平面。
 * 右：v₁ = (2, 1)，v₂ = (4, 2) = 2v₁ 共线，只能张成过原点的一条直线；
 *     t = (−1, 2) 不在这条直线上，所以不能用 v₁、v₂ 线性表示。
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

const O1 = { x: 190, y: 320 };
const U1 = 42;
const O2 = { x: 600, y: 320 };
const U2 = 36;

const pt = (o: { x: number; y: number }, u: number, x: number, y: number) => ({
  x: o.x + x * u,
  y: o.y - y * u,
});

export function SpanFigure() {
  const v1 = pt(O1, U1, 2, 1);
  const v2 = pt(O1, U1, -1, 2);
  const t = pt(O1, U1, 1, 3);

  const w1 = pt(O2, U2, 2, 1);
  const w2 = pt(O2, U2, 4, 2);
  const target = pt(O2, U2, -1, 2);

  // 整数组合 m v₁ + n v₂ 的斜网格（只用于左图）。
  const latticeLines: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
  const dir1 = { x: 2 * U1, y: -U1 };
  const dir2 = { x: -U1, y: -2 * U1 };
  for (let n = -6; n <= 6; n += 1) {
    const from = { x: O1.x - 9 * dir1.x + n * dir2.x, y: O1.y - 9 * dir1.y + n * dir2.y };
    const to = { x: O1.x + 9 * dir1.x + n * dir2.x, y: O1.y + 9 * dir1.y + n * dir2.y };
    latticeLines.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y });
  }
  for (let m = -9; m <= 9; m += 1) {
    const from = { x: O1.x + m * dir1.x - 6 * dir2.x, y: O1.y + m * dir1.y - 6 * dir2.y };
    const to = { x: O1.x + m * dir1.x + 6 * dir2.x, y: O1.y + m * dir1.y + 6 * dir2.y };
    latticeLines.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y });
  }

  return (
    <svg
      viewBox="0 0 800 444"
      role="img"
      aria-labelledby="ch3-s2a-span-title ch3-s2a-span-desc"
    >
      <title id="ch3-s2a-span-title">两个向量张成平面或直线，以及目标向量的线性表示</title>
      <desc id="ch3-s2a-span-desc">
        左图：v₁ 等于 (2,1)，v₂ 等于 (−1,2)，二者不共线；目标向量 t 等于 (1,3)，正好是 v₁ 加 v₂。
        以 v₁、v₂ 为方向画出的整数网格铺满整个平面，说明取实数系数时可以合成平面上任意向量。
        右图：v₁ 等于 (2,1)，v₂ 等于 (4,2)，二者共线，只张成一条直线；目标向量 t 等于 (−1,2) 不在直线上，所以不能表示为 v₁、v₂ 的线性组合。
      </desc>

      <defs>
        <marker
          id="ch3-s2a-span-arrow-teal"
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
          id="ch3-s2a-span-arrow-rust"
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
          id="ch3-s2a-span-arrow-ink"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
        </marker>
        <clipPath id="ch3-s2a-span-clip-left">
          <rect x="36" y="90" width="360" height="306" />
        </clipPath>
        <clipPath id="ch3-s2a-span-clip-right">
          <rect x="430" y="90" width="352" height="306" />
        </clipPath>
      </defs>

      {/* ---------------- 左图：不共线 ---------------- */}
      <text x="30" y="30" fill="var(--rust)" style={eyebrow}>
        SPAN · TWO DIRECTIONS
      </text>
      <text x="30" y="54" fill="var(--ink)" style={display} fontSize="16">
        ① 不共线：张成整个平面
      </text>

      <g clipPath="url(#ch3-s2a-span-clip-left)">
        {latticeLines.map((line, index) => (
          <line
            key={`lattice-${index}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="var(--teal)"
            strokeOpacity="0.14"
            strokeWidth="0.8"
          />
        ))}
        <line x1="36" y1={O1.y} x2="390" y2={O1.y} stroke="var(--ink-muted)" strokeWidth="1" />
        <line x1={O1.x} y1="94" x2={O1.x} y2="396" stroke="var(--ink-muted)" strokeWidth="1" />
      </g>
      <text x="386" y={O1.y + 15} textAnchor="end" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₁
      </text>
      <text x={O1.x + 9} y="100" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₂
      </text>

      {/* 以 v₁、v₂ 为邻边的平行四边形：t = v₁ + v₂ */}
      <path
        d={`M ${v1.x} ${v1.y} L ${t.x} ${t.y} L ${v2.x} ${v2.y}`}
        fill="none"
        stroke="var(--ink-muted)"
        strokeWidth="1.1"
        strokeDasharray="5 4"
      />
      <line
        x1={O1.x}
        y1={O1.y}
        x2={v1.x}
        y2={v1.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-span-arrow-teal)"
      />
      <line
        x1={O1.x}
        y1={O1.y}
        x2={v2.x}
        y2={v2.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-span-arrow-teal)"
      />
      <line
        x1={O1.x}
        y1={O1.y}
        x2={t.x}
        y2={t.y}
        stroke="var(--rust)"
        strokeWidth="2.4"
        markerEnd="url(#ch3-s2a-span-arrow-rust)"
      />
      <circle cx={O1.x} cy={O1.y} r="2.5" fill="var(--ink)" />
      <text x={v1.x + 6} y={v1.y + 13} style={display} fontSize="14" fill="var(--teal-deep)">
        v₁
      </text>
      <text x={v2.x - 16} y={v2.y - 8} style={display} fontSize="14" fill="var(--teal-deep)">
        v₂
      </text>
      <text x={t.x + 9} y={t.y + 4} style={display} fontSize="14" fill="var(--rust-deep)">
        t=v₁+v₂
      </text>
      <text x="210" y="424" textAnchor="middle" style={note}>
        v₁=(2,1)，v₂=(−1,2)，t=(1,3)
      </text>

      {/* ---------------- 右图：共线 ---------------- */}
      <text x="444" y="30" fill="var(--rust)" style={eyebrow}>
        SPAN · ONE LINE
      </text>
      <text x="444" y="54" fill="var(--ink)" style={display} fontSize="16">
        ② 共线：只张成一条直线
      </text>

      <g clipPath="url(#ch3-s2a-span-clip-right)">
        <line x1="430" y1={O2.y} x2="780" y2={O2.y} stroke="var(--ink-muted)" strokeWidth="1" />
        <line x1={O2.x} y1="94" x2={O2.x} y2="396" stroke="var(--ink-muted)" strokeWidth="1" />
        {/* 过原点、方向为 v₁ 的整条直线 */}
        <line
          x1={O2.x - 2.4 * 2 * U2}
          y1={O2.y + 2.4 * U2}
          x2={O2.x + 2.4 * 2 * U2}
          y2={O2.y - 2.4 * U2}
          stroke="var(--ink-faint)"
          strokeWidth="1.1"
          strokeDasharray="7 5"
        />
      </g>
      <text x="776" y={O2.y + 15} textAnchor="end" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₁
      </text>
      <text x={O2.x + 9} y="100" style={sans} fontSize="10" fill="var(--ink-muted)">
        x₂
      </text>

      <line
        x1={O2.x}
        y1={O2.y}
        x2={w1.x}
        y2={w1.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-span-arrow-teal)"
      />
      <line
        x1={O2.x}
        y1={O2.y}
        x2={w2.x}
        y2={w2.y}
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#ch3-s2a-span-arrow-teal)"
      />
      <line
        x1={O2.x}
        y1={O2.y}
        x2={target.x}
        y2={target.y}
        stroke="var(--rust)"
        strokeWidth="2.2"
        strokeDasharray="6 4"
        markerEnd="url(#ch3-s2a-span-arrow-rust)"
      />
      <circle cx={O2.x} cy={O2.y} r="2.5" fill="var(--ink)" />
      <text x={w1.x + 7} y={w1.y + 13} style={display} fontSize="14" fill="var(--teal-deep)">
        v₁
      </text>
      <text x={w2.x + 7} y={w2.y + 4} style={display} fontSize="14" fill="var(--teal-deep)">
        v₂
      </text>
      <text x={target.x - 8} y={target.y - 10} textAnchor="end" style={display} fontSize="14" fill="var(--rust-deep)">
        t=(−1,2)
      </text>
      <text x="604" y="424" textAnchor="middle" style={note}>
        v₂=2v₁，t 不在直线上 ⇒ 不能表示
      </text>
    </svg>
  );
}
