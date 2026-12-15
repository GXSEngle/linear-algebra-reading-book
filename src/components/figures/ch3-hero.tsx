/**
 * Chapter 3 hero: two non-collinear vectors v1=(2,1), v2=(1,2) span the plane;
 * the target t=(4,5) has coordinates (1,2) in this basis.
 */
import { M } from '@/components/ui/Tex';

export function VectorSpaceHeroFigure() {
  const scale = 52;
  const ox = 86;
  const oy = 312;
  const map = (x: number, y: number): [number, number] => [ox + x * scale, oy - y * scale];
  const v1 = map(2, 1);
  const v2 = map(1, 2);
  const t = map(4, 5);
  const v1x2 = map(4, 2);
  const v2x2 = map(2, 4);
  const gridX = [0, 1, 2, 3, 4, 5];
  const gridY = [0, 1, 2, 3, 4, 5];
  const poly = (points: Array<[number, number]>) => points.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <figure className="hero-figure hero-figure--ch3" aria-labelledby="hero3-figure-caption">
      <div className="hero-figure-canvas">
        <svg viewBox="0 0 560 390" role="img" aria-labelledby="hero3-figure-title hero3-figure-desc">
          <title id="hero3-figure-title">两个不共线的向量张成整个平面</title>
          <desc id="hero3-figure-desc">
            向量 v1=(2,1)、v2=(1,2) 不共线，它们的所有线性组合铺满整个平面。目标向量 t=(4,5) 可以写成 1 倍 v1 加 2 倍 v2，所以在基 v1、v2 下的坐标是 (1,2)。
          </desc>
          <defs>
            <marker id="hero3-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--teal)" />
            </marker>
            <marker id="hero3-arrow-rust" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)" />
            </marker>
            <marker id="hero3-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink)" />
            </marker>
          </defs>

          <text x="22" y="26" className="hero-svg-small" letterSpacing="1.4" fill="var(--rust)">
            R² 中的一组基
          </text>

          {gridX.map((x) => (
            <line key={`gx-${x}`} x1={map(x, 0)[0]} y1={map(0, 0)[1]} x2={map(x, 5)[0]} y2={map(0, 5)[1]} className="hero-grid" />
          ))}
          {gridY.map((y) => (
            <line key={`gy-${y}`} x1={map(0, y)[0]} y1={map(0, y)[1]} x2={map(5, y)[0]} y2={map(0, y)[1]} className="hero-grid" />
          ))}
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={map(5, 0)[0]} y2={map(0, 0)[1]} className="hero-axis" />
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={map(0, 0)[0]} y2={map(0, 5)[1]} className="hero-axis" />

          {/* the parallelogram showing t = v1 + 2 v2 */}
          <polygon points={poly([map(0, 0), v1, t, v2x2])} fill="rgba(15,95,90,0.12)" stroke="var(--teal)" strokeWidth="1.4" />
          {/* the unit parallelogram of v1, v2 */}
          <polygon points={poly([map(0, 0), v1, map(3, 3), v2])} fill="rgba(176,81,43,0.08)" stroke="var(--rust)" strokeWidth="1" strokeDasharray="3 3" opacity="0.85" />

          {/* span hint: arrows of multiples */}
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={v1x2[0]} y2={v1x2[1]} stroke="var(--teal)" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.55" />
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={v2x2[0]} y2={v2x2[1]} stroke="var(--rust)" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.55" />

          {/* basis vectors */}
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={v1[0]} y2={v1[1]} stroke="var(--teal)" strokeWidth="2.4" markerEnd="url(#hero3-arrow-teal)" />
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={v2[0]} y2={v2[1]} stroke="var(--rust)" strokeWidth="2.4" markerEnd="url(#hero3-arrow-rust)" />
          {/* target t */}
          <line x1={map(0, 0)[0]} y1={map(0, 0)[1]} x2={t[0]} y2={t[1]} stroke="var(--ink)" strokeWidth="2.1" markerEnd="url(#hero3-arrow-ink)" />

          <text x={v1[0] + 6} y={v1[1] + 16} className="hero-svg-label" fill="var(--teal-deep)">
            v₁ = (2,1)
          </text>
          <text x={v2[0] - 8} y={v2[1] - 8} textAnchor="end" className="hero-svg-label" fill="var(--rust)">
            v₂ = (1,2)
          </text>
          <text x={t[0] - 6} y={t[1] - 12} textAnchor="end" className="hero-svg-label" fill="var(--ink)">
            t = (4,5)
          </text>
          <text x={t[0] - 4} y={t[1] + 18} textAnchor="end" className="hero-svg-small" fill="var(--ink-muted)">
            t = 1·v₁ + 2·v₂
          </text>

          <text x="22" y="370" className="hero-svg-small" fill="var(--ink-muted)">
            任意方向都能由 v₁、v₂ 组合出来：{'\u201c'}张成{'\u201d'}整个 R²
          </text>

          {/* right-hand reading */}
          <g transform="translate(334, 58)">
            <text x="0" y="0" className="hero-svg-small" letterSpacing="1.2" fill="var(--ink-muted)">
              两个不共线的向量
            </text>
            <text x="0" y="30" className="hero-svg-label" fill="var(--teal-deep)">
              v₁ = (2,1)ᵀ
            </text>
            <text x="0" y="52" className="hero-svg-label" fill="var(--rust)">
              v₂ = (1,2)ᵀ
            </text>
            <line x1="0" y1="68" x2="150" y2="68" stroke="var(--hairline)" />
            <text x="0" y="90" className="hero-svg-small" fill="var(--ink-muted)">
              目标向量：
            </text>
            <text x="0" y="112" className="hero-svg-label" fill="var(--ink)">
              t = (4,5)ᵀ
            </text>
            <text x="0" y="140" className="hero-svg-label" fill="var(--ink)">
              = 1·v₁ + 2·v₂
            </text>
            <text x="0" y="166" className="hero-svg-small" fill="var(--ink-muted)">
              t 在基下的坐标：
            </text>
            <text x="0" y="192" className="hero-svg-label" fill="var(--teal-deep)">
              (1, 2)
            </text>
            <text x="0" y="222" className="hero-svg-small" fill="var(--ink-muted)">
              标准基下是 (4,5)；
            </text>
            <text x="0" y="242" className="hero-svg-small" fill="var(--ink-muted)">
              换一组基，坐标就变了。
            </text>
          </g>
        </svg>
      </div>
      <figcaption id="hero3-figure-caption" className="hero-figure-caption">
        <span className="figure-label">图 3.0</span>
        <span>
          两个不共线的向量 <M>{String.raw`\boldsymbol{v}_1=(2,1)^{\mathrm T}`}</M>、
          <M>{String.raw`\boldsymbol{v}_2=(1,2)^{\mathrm T}`}</M> 张成整个 <M>{String.raw`\mathbb{R}^2`}</M>；
          <M>{String.raw`\boldsymbol{t}=(4,5)^{\mathrm T}=1\boldsymbol{v}_1+2\boldsymbol{v}_2`}</M>，所以它在基{' '}
          <M>{String.raw`\{\boldsymbol{v}_1,\boldsymbol{v}_2\}`}</M> 下的坐标是 <M>(1,2)</M>。这一章要回答的，就是“一组向量能撑起什么”以及“怎样把向量写成这组向量的组合”。
        </span>
      </figcaption>
    </figure>
  );
}
