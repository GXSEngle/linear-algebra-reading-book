/**
 * 图 3.5 — 正交投影与 Gram–Schmidt 的二维例子。
 *
 * u = (3,1)，v = (1,3)。
 * v 在 u 上的投影 p = ((v·u)/(u·u))u = (3/5)(3,1) = (9/5, 3/5)，
 * 余量 v − p = (−4/5, 12/5)，它垂直于 u。
 * 单位化后 e₁ = (3,1)/√10，e₂ = (−1,3)/√10。
 *
 * 所有坐标都由向量分量的公式直接算出，图中只做屏幕坐标换算（y 轴翻转）。
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;

interface Pt {
  x: number;
  y: number;
}

function sub(a: Pt, b: Pt): Pt {
  return { x: a.x - b.x, y: a.y - b.y };
}

function unit(v: Pt): Pt {
  const len = Math.hypot(v.x, v.y);
  return { x: v.x / len, y: v.y / len };
}

function add(a: Pt, b: Pt): Pt {
  return { x: a.x + b.x, y: a.y + b.y };
}

function scale(v: Pt, k: number): Pt {
  return { x: v.x * k, y: v.y * k };
}

/** A right-angle mark at `at` between two unit directions. */
function RightAngleMark({ at, a, b, size = 9 }: { at: Pt; a: Pt; b: Pt; size?: number }) {
  const p1 = add(at, scale(a, size));
  const p2 = add(p1, scale(b, size));
  const p3 = add(at, scale(b, size));
  return (
    <path
      d={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y}`}
      fill="none"
      stroke="var(--ink-muted)"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function OrthogonalProjectionFigure() {
  /* Left panel: u, v and the projection. */
  const O: Pt = { x: 80, y: 390 };
  const S = 70;
  const toScreen = (x: number, y: number): Pt => ({ x: O.x + S * x, y: O.y - S * y });
  const u = toScreen(3, 1);
  const v = toScreen(1, 3);
  const p = toScreen(1.8, 0.6);
  const uDir = unit(sub(u, O));
  const residualDir = unit(sub(v, p));

  /* Right panel: the unit pair after normalization. */
  const O2: Pt = { x: 570, y: 255 };
  const R = 80;
  const e1 = { x: O2.x + (R * 3) / Math.sqrt(10), y: O2.y - R / Math.sqrt(10) };
  const e2 = { x: O2.x - R / Math.sqrt(10), y: O2.y + (R * 3) / Math.sqrt(10) };
  const e1Dir = unit(sub(e1, O2));
  const e2Dir = unit(sub(e2, O2));

  return (
    <svg
      viewBox="0 0 760 510"
      role="img"
      aria-labelledby="ch3-s2b-ortho-title ch3-s2b-ortho-desc"
    >
      <title id="ch3-s2b-ortho-title">正交投影与 Gram–Schmidt 正交化</title>
      <desc id="ch3-s2b-ortho-desc">
        左图：u 为 (3,1)，v 为 (1,3)。v 在 u 上的投影 p 等于 (9/5, 3/5)，余量
        v 减 p 等于 (-4/5, 12/5)，与 u 垂直。右图：单位化后得到两个互相垂直的单位向量
        e1 等于 (3,1)/根号10，e2 等于 (-1,3)/根号10。
      </desc>

      <defs>
        <marker
          id="ch3-s2b-ortho-arrow-teal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
        <marker
          id="ch3-s2b-ortho-arrow-rust"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
        </marker>
        <marker
          id="ch3-s2b-ortho-arrow-ink"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-soft)" />
        </marker>
      </defs>

      <text x="30" y="27" style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        ORTHOGONAL PROJECTION / GRAM–SCHMIDT
      </text>
      <text x="30" y="53" style={display} fontSize="20" fill="var(--ink)">
        把 v 拆成 u 方向与垂直方向
      </text>

      {/* ----------------------------- left panel ----------------------------- */}
      <text x="30" y="86" style={sans} fontSize="12" fontWeight="600" fill="var(--teal-deep)">
        v 在 u 上的投影
      </text>

      {[1, 2, 3].map((k) => (
        <line
          key={`v-grid-${k}`}
          x1={O.x + S * k}
          y1={O.y}
          x2={O.x + S * k}
          y2={O.y - S * 3.5}
          stroke="var(--hairline)"
          strokeWidth="1"
        />
      ))}
      {[1, 2, 3].map((k) => (
        <line
          key={`h-grid-${k}`}
          x1={O.x}
          y1={O.y - S * k}
          x2={O.x + S * 3.6}
          y2={O.y - S * k}
          stroke="var(--hairline)"
          strokeWidth="1"
        />
      ))}
      {[1, 2, 3].map((k) => (
        <text
          key={`x-tick-${k}`}
          x={O.x + S * k}
          y={O.y + 16}
          textAnchor="middle"
          fill="var(--ink-muted)"
          style={sans}
          fontSize="10"
        >
          {k}
        </text>
      ))}
      {[1, 2, 3].map((k) => (
        <text
          key={`y-tick-${k}`}
          x={O.x - 11}
          y={O.y - S * k + 3}
          textAnchor="end"
          fill="var(--ink-muted)"
          style={sans}
          fontSize="10"
        >
          {k}
        </text>
      ))}

      <line
        x1={O.x}
        y1={O.y}
        x2={O.x + S * 3.75}
        y2={O.y}
        stroke="var(--ink-soft)"
        strokeWidth="1.2"
        markerEnd="url(#ch3-s2b-ortho-arrow-ink)"
      />
      <line
        x1={O.x}
        y1={O.y}
        x2={O.x}
        y2={O.y - S * 3.9}
        stroke="var(--ink-soft)"
        strokeWidth="1.2"
        markerEnd="url(#ch3-s2b-ortho-arrow-ink)"
      />

      <line
        x1={O.x}
        y1={O.y}
        x2={v.x}
        y2={v.y}
        stroke="var(--rust)"
        strokeWidth="2"
        markerEnd="url(#ch3-s2b-ortho-arrow-rust)"
      />
      <line
        x1={O.x}
        y1={O.y}
        x2={u.x}
        y2={u.y}
        stroke="var(--teal-deep)"
        strokeWidth="2"
        markerEnd="url(#ch3-s2b-ortho-arrow-teal)"
      />
      <line
        x1={p.x}
        y1={p.y}
        x2={v.x}
        y2={v.y}
        stroke="var(--rust-deep)"
        strokeWidth="1.8"
        strokeDasharray="5 4"
        markerEnd="url(#ch3-s2b-ortho-arrow-rust)"
      />

      <RightAngleMark at={p} a={uDir} b={residualDir} />
      <circle cx={p.x} cy={p.y} r="3.2" fill="var(--teal-deep)" />
      <text x={p.x + 10} y={p.y + 22} fill="var(--teal-deep)" style={sans} fontSize="11.5">
        p=(9/5, 3/5)
      </text>
      <text x={u.x - 66} y={u.y - 18} fill="var(--teal-deep)" style={sans} fontSize="12">
        u=(3,1)
      </text>
      <text x={v.x - 68} y={v.y - 12} fill="var(--rust-deep)" style={sans} fontSize="12">
        v=(1,3)
      </text>
      <text x={(p.x + v.x) / 2 + 15} y={(p.y + v.y) / 2 + 5} fill="var(--rust-deep)" style={sans} fontSize="11.5">
        v−p
      </text>
      <text x={O.x - 14} y={O.y + 17} fill="var(--ink-muted)" style={sans} fontSize="11">
        O
      </text>
      <text x="30" y="438" fill="var(--ink-muted)" style={sans} fontSize="11.5">
        v = p + (v−p)，其中 p ∥ u，(v−p) ⊥ u
      </text>

      {/* ---------------------------- right panel ----------------------------- */}
      <text x="420" y="86" style={sans} fontSize="12" fontWeight="600" fill="var(--teal-deep)">
        单位化后：两两正交的单位向量
      </text>
      <circle
        cx={O2.x}
        cy={O2.y}
        r={R}
        fill="var(--teal-wash)"
        fillOpacity="0.45"
        stroke="var(--hairline-strong)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <line
        x1={O2.x}
        y1={O2.y}
        x2={e1.x}
        y2={e1.y}
        stroke="var(--teal-deep)"
        strokeWidth="2"
        markerEnd="url(#ch3-s2b-ortho-arrow-teal)"
      />
      <line
        x1={O2.x}
        y1={O2.y}
        x2={e2.x}
        y2={e2.y}
        stroke="var(--teal-deep)"
        strokeWidth="2"
        markerEnd="url(#ch3-s2b-ortho-arrow-teal)"
      />
      <RightAngleMark at={O2} a={e1Dir} b={e2Dir} size={8} />
      <text x={e1.x + 8} y={e1.y - 8} fill="var(--teal-deep)" style={sans} fontSize="12">
        e₁
      </text>
      <text x={e2.x - 30} y={e2.y + 20} fill="var(--teal-deep)" style={sans} fontSize="12">
        e₂
      </text>
      <text x={O2.x - 200} y={O2.y + 100} fill="var(--ink-muted)" style={sans} fontSize="11">
        ‖e₁‖=‖e₂‖=1，e₁⊥e₂
      </text>

      <text x="420" y="402" fill="var(--ink)" style={sans} fontSize="11.5">
        u·v = 6，u·u = 10，p = (u·v)/(u·u)·u
      </text>
      <text x="420" y="426" fill="var(--ink)" style={sans} fontSize="11.5">
        p = (9/5, 3/5)，v−p = (−4/5, 12/5)
      </text>
      <text x="420" y="450" fill="var(--ink)" style={sans} fontSize="11.5">
        e₁ = (3,1)/√10，e₂ = (−1,3)/√10
      </text>
      <text x="420" y="474" fill="var(--ink-muted)" style={sans} fontSize="11">
        v−p 与 u 正交，因此 e₂ 与 e₁ 正交
      </text>
    </svg>
  );
}
