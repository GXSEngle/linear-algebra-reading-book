/**
 * 图 3.7 — the same vector in two different bases.
 *
 * Left panel: standard basis e1=(1,0), e2=(0,1), v=(3,1) has coordinates (3,1).
 * Right panel: skew basis b1=(1,1), b2=(1,-1), the same v equals 2b1+b2 and has
 * coordinates (2,1). The arrow v is identical in both panels; only the grid
 * (the directions in which we count steps) changes.
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

const S = 38;
const LEFT = { x: 170, y: 255 };
const RIGHT = { x: 650, y: 255 };

function screen(origin: { x: number; y: number }, x: number, y: number) {
  return { x: origin.x + x * S, y: origin.y - y * S };
}

const leftX = [-1, 0, 1, 2, 3, 4];
const leftY = [-2, -1, 0, 1, 2, 3];
const rightSteps = [-1, 0, 1, 2];

export function CoordinateGridFigure() {
  const leftE1 = screen(LEFT, 1, 0);
  const leftE2 = screen(LEFT, 0, 1);
  const leftV = screen(LEFT, 3, 1);
  const leftFootX = screen(LEFT, 3, 0);
  const leftFootY = screen(LEFT, 0, 1);

  const rightB1 = screen(RIGHT, 1, 1);
  const rightB2 = screen(RIGHT, 1, -1);
  const rightV = screen(RIGHT, 3, 1);
  const rightCorner = screen(RIGHT, 2, 2);

  return (
    <svg
      viewBox="0 0 900 450"
      role="img"
      aria-label="同一个向量 v=(3,1) 在标准基 e1、e2 下的坐标是 (3,1)，在斜基 b1=(1,1)、b2=(1,-1) 下的坐标是 (2,1)。两幅图中的箭头 v 完全相同，改变的是坐标网格与读坐标的方向。"
    >
      <defs>
        <marker
          id="ch3s4-arrow-teal"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
        </marker>
        <marker
          id="ch3s4-arrow-rust"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
        </marker>
      </defs>

      <text x={30} y={27} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        SAME VECTOR, TWO BASES
      </text>
      <text x={30} y={50} style={display} fontSize="20" fill="var(--ink)">
        同一个向量 v=(3,1)，换一组基，坐标就换一套
      </text>

      <line x1={450} y1={66} x2={450} y2={436} stroke="var(--hairline)" />

      {/* ----------------------------- left: standard basis ----------------------------- */}
      <text x={LEFT.x} y={80} textAnchor="middle" style={sans} fontSize="12" fill="var(--ink-soft)" fontWeight="600">
        标准基 e₁=(1,0)，e₂=(0,1)
      </text>

      {leftX.map((x) => {
        const a = screen(LEFT, x, -2);
        const b = screen(LEFT, x, 3);
        return (
          <line
            key={`left-v-${x}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--ink-faint)"
            strokeWidth={x === 0 ? 1.1 : 0.7}
            opacity={x === 0 ? 0.8 : 0.5}
          />
        );
      })}
      {leftY.map((y) => {
        const a = screen(LEFT, -1, y);
        const b = screen(LEFT, 4, y);
        return (
          <line
            key={`left-h-${y}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--ink-faint)"
            strokeWidth={y === 0 ? 1.1 : 0.7}
            opacity={y === 0 ? 0.8 : 0.5}
          />
        );
      })}

      {/* dashed projections of v onto the two standard axes */}
      <line
        x1={leftV.x}
        y1={leftV.y}
        x2={leftFootX.x}
        y2={leftFootX.y}
        stroke="var(--teal)"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.6"
      />
      <line
        x1={leftV.x}
        y1={leftV.y}
        x2={leftFootY.x}
        y2={leftFootY.y}
        stroke="var(--teal)"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.6"
      />

      <line
        x1={LEFT.x}
        y1={LEFT.y}
        x2={leftE1.x}
        y2={leftE1.y}
        stroke="var(--rust)"
        strokeWidth="1.8"
        markerEnd="url(#ch3s4-arrow-rust)"
      />
      <line
        x1={LEFT.x}
        y1={LEFT.y}
        x2={leftE2.x}
        y2={leftE2.y}
        stroke="var(--rust)"
        strokeWidth="1.8"
        markerEnd="url(#ch3s4-arrow-rust)"
      />
      <line
        x1={LEFT.x}
        y1={LEFT.y}
        x2={leftV.x}
        y2={leftV.y}
        stroke="var(--teal)"
        strokeWidth="2.4"
        markerEnd="url(#ch3s4-arrow-teal)"
      />
      <circle cx={leftV.x} cy={leftV.y} r="4" fill="var(--teal)" />
      <text x={leftE1.x + 8} y={leftE1.y + 18} style={display} fontSize="15" fill="var(--rust)">
        e₁
      </text>
      <text x={leftE2.x - 22} y={leftE2.y - 8} style={display} fontSize="15" fill="var(--rust)">
        e₂
      </text>
      <text x={leftV.x + 9} y={leftV.y - 8} style={display} fontSize="15" fill="var(--teal)">
        v
      </text>
      <text x={LEFT.x - 12} y={LEFT.y + 17} style={sans} fontSize="11" fill="var(--ink-muted)">
        O
      </text>

      {/* ----------------------------- right: skew basis ----------------------------- */}
      <text x={RIGHT.x} y={80} textAnchor="middle" style={sans} fontSize="12" fill="var(--ink-soft)" fontWeight="600">
        斜基 b₁=(1,1)，b₂=(1,-1)
      </text>

      {rightSteps.map((c1) => {
        // Fix the b1-coordinate c1; vary the b2-coordinate from -1 to 2.
        const a = screen(RIGHT, c1 - 1, c1 + 1);
        const b = screen(RIGHT, c1 + 2, c1 - 2);
        return (
          <line
            key={`right-c1-${c1}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--ink-faint)"
            strokeWidth="0.7"
            opacity="0.5"
          />
        );
      })}
      {rightSteps.map((c2) => {
        // Fix the b2-coordinate c2; vary the b1-coordinate from -1 to 2.
        const a = screen(RIGHT, -1 + c2, -1 - c2);
        const b = screen(RIGHT, 2 + c2, 2 - c2);
        return (
          <line
            key={`right-c2-${c2}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--ink-faint)"
            strokeWidth="0.7"
            opacity="0.5"
          />
        );
      })}

      {/* dashed "2 b1 + 1 b2" path */}
      <polyline
        points={`${RIGHT.x},${RIGHT.y} ${rightCorner.x},${rightCorner.y} ${rightV.x},${rightV.y}`}
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        opacity="0.75"
      />

      <line
        x1={RIGHT.x}
        y1={RIGHT.y}
        x2={rightB1.x}
        y2={rightB1.y}
        stroke="var(--rust)"
        strokeWidth="1.8"
        markerEnd="url(#ch3s4-arrow-rust)"
      />
      <line
        x1={RIGHT.x}
        y1={RIGHT.y}
        x2={rightB2.x}
        y2={rightB2.y}
        stroke="var(--rust)"
        strokeWidth="1.8"
        markerEnd="url(#ch3s4-arrow-rust)"
      />
      <line
        x1={RIGHT.x}
        y1={RIGHT.y}
        x2={rightV.x}
        y2={rightV.y}
        stroke="var(--teal)"
        strokeWidth="2.4"
        markerEnd="url(#ch3s4-arrow-teal)"
      />
      <circle cx={rightV.x} cy={rightV.y} r="4" fill="var(--teal)" />
      <text x={rightB1.x + 9} y={rightB1.y - 7} style={display} fontSize="15" fill="var(--rust)">
        b₁
      </text>
      <text x={rightB2.x + 9} y={rightB2.y + 20} style={display} fontSize="15" fill="var(--rust)">
        b₂
      </text>
      <text x={rightV.x + 9} y={rightV.y - 8} style={display} fontSize="15" fill="var(--teal)">
        v
      </text>
      <text x={RIGHT.x - 12} y={RIGHT.y + 17} style={sans} fontSize="11" fill="var(--ink-muted)">
        O
      </text>

      {/* ----------------------------- read-out equations ----------------------------- */}
      <text x={LEFT.x} y={424} textAnchor="middle" style={mono} fontSize="13" fill="var(--ink)">
        v = 3e₁ + 1e₂  ⟹  坐标 (3, 1)
      </text>
      <text x={RIGHT.x} y={424} textAnchor="middle" style={mono} fontSize="13" fill="var(--ink)">
        v = 2b₁ + 1b₂  ⟹  坐标 (2, 1)
      </text>
    </svg>
  );
}
