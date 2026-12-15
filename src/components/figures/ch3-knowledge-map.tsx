/**
 * Chapter 3 knowledge map. The main chain runs from n-dimensional vectors to
 * linear representation, dependence, maximal independent groups/rank, row and
 * column rank, and finally bases/dimensions/coordinates. Orthogonal vector
 * groups are a tool branch; chapter synthesis sits at the end.
 */
export function KnowledgeMap3() {
  const node = (
    x: number,
    y: number,
    no: string,
    title: string,
    sub: string,
    variant: 'default' | 'accent' | 'filled' = 'default',
  ) => (
    <g key={no} transform={`translate(${x}, ${y})`} className={`km-node km-node--${variant}`}>
      <rect width="150" height="70" rx="3" />
      <text x="12" y="20" className="km-no">
        {no}
      </text>
      <text x="12" y="40" className="km-title">
        {title}
      </text>
      <text x="12" y="57" className="km-sub">
        {sub}
      </text>
    </g>
  );

  return (
    <figure className="book-figure book-figure--plain knowledge-map" aria-labelledby="km3-caption">
      <div className="book-figure-canvas">
        <svg viewBox="0 0 700 380" role="img" aria-labelledby="km3-title km3-desc">
          <title id="km3-title">第三章知识结构图</title>
          <desc id="km3-desc">
            从 n 维向量与线性运算出发，先学线性表示与向量组等价，再学线性相关与无关及判定方法；判定方法服务于极大无关组与秩，并引出矩阵的行秩与列秩；极大无关组给出基，秩给出维数，坐标由基唯一确定；正交向量组是构造正交基的工具分支；最后由综合例题串联全部方法。
          </desc>
          <defs>
            <marker id="km3-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--ink-muted)" />
            </marker>
          </defs>

          <text x="20" y="22" className="km-caption">
            一条主线：向量 → 线性表示 → 相关/无关 → 秩与极大无关组 → 行秩=列秩 → 基、维数、坐标。
          </text>

          {node(20, 42, '§3.1', 'n 维向量', '线性运算、Rⁿ、运算律', 'accent')}
          {node(185, 42, '§3.2.1', '线性表示与等价', '线性组合、相互表示', 'default')}
          {node(350, 42, '§3.2.2', '相关与无关', '非零关系、几何直观', 'default')}
          {node(515, 42, '§3.2.3', '相关性判定', '列矩阵、秩、行列式', 'default')}

          {node(20, 164, '§3.2.4', '正交向量组', '内积、正交化', 'default')}
          {node(185, 164, '§3.3.1', '极大无关组与秩', '主元列、表示系数', 'default')}
          {node(350, 164, '§3.3.2', '行秩 = 列秩', '矩阵秩的向量解释', 'default')}
          {node(515, 164, '§3.4', '基、维数与坐标', '标准基、不同基下坐标', 'default')}

          {node(350, 286, '§3.5', '综合与例题', '方法选择、步骤、失分点', 'filled')}

          <line x1="170" y1="77" x2="181" y2="77" className="km-edge" markerEnd="url(#km3-arrow)" />
          <line x1="335" y1="77" x2="346" y2="77" className="km-edge" markerEnd="url(#km3-arrow)" />
          <line x1="500" y1="77" x2="511" y2="77" className="km-edge" markerEnd="url(#km3-arrow)" />

          <path d="M 590 112 C 590 134, 590 144, 590 160" fill="none" className="km-edge" markerEnd="url(#km3-arrow)" />
          <text x="598" y="140" className="km-side-note">判定为秩服务</text>

          <path d="M 425 112 C 405 132, 300 142, 272 160" fill="none" className="km-edge" markerEnd="url(#km3-arrow)" />
          <text x="330" y="128" className="km-side-note">判定 → 求秩</text>

          <path d="M 170 199 C 190 199, 232 199, 250 199" fill="none" className="km-edge" markerEnd="url(#km3-arrow)" />
          <line x1="335" y1="199" x2="346" y2="199" className="km-edge" markerEnd="url(#km3-arrow)" />
          <line x1="500" y1="199" x2="511" y2="199" className="km-edge" markerEnd="url(#km3-arrow)" />
          <text x="204" y="192" className="km-side-note">正交基/坐标</text>

          <path d="M 590 234 C 590 258, 560 268, 508 282" fill="none" className="km-edge" markerEnd="url(#km3-arrow)" />
          <path d="M 425 234 C 430 258, 450 270, 470 282" fill="none" className="km-edge" markerEnd="url(#km3-arrow)" />
          <text x="486" y="266" className="km-side-note">殊途同归</text>

          <line x1="20" y1="336" x2="680" y2="336" className="km-rule" />
          <text x="20" y="360" className="km-next">
            通向后续章节：线性方程组（解的结构）→ 特征值（特征向量就是不变方向）→ 二次型（正交对角化）
          </text>
        </svg>
      </div>
      <figcaption id="km3-caption" className="book-figure-caption">
        <span className="figure-label">图 3.1</span>
        <span>
          第三章知识结构。箭头表示“为下一件事提供工具”：线性表示是“相关”的语言，相关性的判定服务于秩；极大无关组给出基，向量组的秩给出维数；正交向量组既是“无关”的特例，也是构造正交基、简化坐标的工具。§3.5 把这条主线收束成方法选择。
        </span>
      </figcaption>
    </figure>
  );
}
