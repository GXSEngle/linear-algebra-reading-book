/**
 * 图 3.8 — 第三章综合题的方法决策图。
 *
 * 六类问法按“关系 → 数量 → 坐标/方向”的顺序排布；顶部是共同准备，
 * 底部是证明题与交卷检查的入口。
 */

const sans = { fontFamily: 'var(--font-sans)' } as const;
const display = { fontFamily: 'var(--font-display)', fontStyle: 'italic' } as const;
const mono = { fontFamily: 'var(--font-display)' } as const;

function Branch({
  x,
  y,
  title,
  accent,
  items,
  width = 224,
  height = 138,
}: {
  x: number;
  y: number;
  title: string;
  accent: string;
  items: string[];
  width?: number;
  height?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="2" fill={accent} opacity="0.07" />
      <rect x={x} y={y} width={width} height={height} rx="2" fill="none" stroke={accent} strokeWidth="1.1" />
      <text x={x + 12} y={y + 22} style={sans} fontSize="11.5" fontWeight="600" fill={accent}>
        {title}
      </text>
      <line x1={x + 12} y1={y + 32} x2={x + width - 12} y2={y + 32} stroke={accent} strokeWidth="0.8" opacity="0.4" />
      {items.map((item, index) => (
        <g key={item}>
          <circle cx={x + 16} cy={y + 50 + index * 22} r="2.1" fill={accent} />
          <text x={x + 25} y={y + 54 + index * 22} style={sans} fontSize="10.2" fill="var(--ink-soft)">
            {item}
          </text>
        </g>
      ))}
    </g>
  );
}

export function MethodMapFigure() {
  return (
    <svg
      viewBox="0 0 760 486"
      role="img"
      aria-label="第三章方法决策图：先区分六类问法。判相关或无关时，向量按列排矩阵、算秩或行列式，含参数先因式分解；问线性表示或等价时解线性方程组，等价要求双向表示；求秩或极大无关组时化行最简形，用主元列回到原向量组；行秩等于列秩等于矩阵秩；求基、维数、坐标时先验证基再解坐标方程；正交化用施密特方法逐次减投影，正交基下坐标用内积除以长度平方。底部提醒证明题先翻译成向量关系，并检查主元列、参数分类和基的条件。"
    >
      <text x={30} y={25} style={sans} fontSize="10" letterSpacing="1.6" fill="var(--rust)" fontWeight="600">
        METHOD MAP
      </text>
      <text x={30} y={48} style={display} fontSize="20" fill="var(--ink)">
        先认题型，再选入口
      </text>

      <rect x={26} y={62} width={708} height={28} rx="2" fill="rgba(255,255,255,0.5)" stroke="var(--hairline-strong)" />
      <text x={380} y={81} textAnchor="middle" style={mono} fontSize="11.5" fill="var(--ink)">
        通用准备：向量按列排成矩阵 A → 只做初等行变换 → 数非零行 / 看主元列
      </text>

      <Branch
        x={26}
        y={106}
        title="① 判相关 / 无关"
        accent="var(--teal-deep)"
        items={[
          '含参数：算 |A| 并因式分解',
          'r(A) < 向量个数 ⇔ 相关',
          '向量个数 > 维数 ⇒ 必相关',
          '找关系：解 Ax=0，取自由变量',
        ]}
      />
      <Branch
        x={268}
        y={106}
        title="② 表示 / 等价"
        accent="var(--rust)"
        items={[
          'β 可否由 α 表示：解 Ax=β',
          '有解 ⇔ β 在张成空间中',
          '等价：两个方向都能线性表示',
          '等价 ⇒ 秩相等；反之不然',
        ]}
      />
      <Branch
        x={510}
        y={106}
        title="③ 秩 / 极大无关组"
        accent="#8a6a2a"
        items={[
          '向量按列排矩阵，化 RREF',
          '主元列 ⇒ 一个极大无关组',
          '秩 = 主元列数 = 非零行数',
          '非主元列系数从 RREF 读出',
        ]}
      />
      <Branch
        x={26}
        y={256}
        title="④ 行秩 / 列秩 / 矩阵秩"
        accent="var(--teal-deep)"
        items={[
          '行秩 = 列秩 = r(A) = r(Aᵀ)',
          '行变换数非零行得行秩',
          '主元列数得列秩',
          'r(AB) ≤ min{r(A), r(B)}',
        ]}
      />
      <Branch
        x={268}
        y={256}
        title="⑤ 基 / 维数 / 坐标"
        accent="var(--rust)"
        items={[
          '基：线性无关 + 生成子空间',
          '维数 = 基中向量的个数',
          '坐标：解 x₁b₁ + … + xᵣbᵣ = γ',
          '基不唯一；固定基下坐标唯一',
        ]}
      />
      <Branch
        x={510}
        y={256}
        title="⑥ 正交 / 正交化"
        accent="#8a6a2a"
        items={[
          'α·β = 0；非零正交组必无关',
          'Gram–Schmidt：逐次减去投影',
          '单位化：除以各向量长度',
          '正交基坐标：内积 ÷ 长度²',
        ]}
      />

      <line x1={30} y1={412} x2={730} y2={412} stroke="var(--hairline)" />
      <text x={30} y={435} style={sans} fontSize="10.3" fill="var(--ink-soft)">
        证明题入口：把结论翻译成“向量组 / 秩 / 线性表示”的语言，再用定义或秩的性质；不要用待证结论。
      </text>
      <text x={30} y={458} style={sans} fontSize="10.3" fill="var(--ink-muted)">
        交卷检查：主元列是否回到原向量组的列标号？含参数是否分类写全？求坐标前是否确认了基？
      </text>
    </svg>
  );
}
