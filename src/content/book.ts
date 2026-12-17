/**
 * The book's table of contents is checked against the published catalogue of
 * 《线性代数（第二版）》(朱玮、周光明、朱砾、谢清明，科学出版社，ISBN 978-7-03-072939-2).
 * The prose, examples, diagrams and exercises in this web edition are original.
 */

export interface FormulaNote {
  label: string;
  tex: string;
}

export interface SectionMeta {
  id: string;
  number: string;
  navTitle: string;
  title: string;
  english?: string;
  anchor: string;
  readingMinutes: number;
  keyConcepts: string[];
  formulas: FormulaNote[];
  examFocus?: string;
}

export interface TocItem {
  number: string;
  title: string;
  children?: Array<{ number: string; title: string }>;
}

export interface ChapterMeta {
  id: number;
  slug: string;
  label: string;
  title: string;
  english: string;
  status: 'complete' | 'planned';
  statusLabel: string;
  blurb: string;
  toc: TocItem[];
  sections: SectionMeta[];
  /** For planned chapters only: what the future chapter will help you connect. */
  bridge?: string[];
  /** For planned chapters only: the genuine questions the chapter will answer. */
  questions?: string[];
  /** For planned chapters only: scope of the future writing work. */
  plan?: string[];
}

export const bookInfo = {
  title: '线性代数',
  subtitle: '结构、计算与直觉',
  kicker: '交互式精读本',
  edition: '五章 · 交互阅读版',
  basis:
    '朱玮、周光明、朱砾、谢清明《线性代数（第二版）》，科学出版社，ISBN 978-7-03-072939-2',
  audience: '大学一年级 · 零基础 · 一个月 · 每天 2–3 小时 · 闭卷考试',
  claim:
    '不把定义、定理、公式、例题排成流水线。先从问题出发，用图像和计算建立直觉，再回到严格的定义，最后落到考试中真正要写的步骤。',
};

export const chapter1Sections: SectionMeta[] = [
  {
    id: 's1',
    number: '1.1',
    navTitle: '全排列及其逆序数',
    title: '全排列及其逆序数',
    english: 'Permutations & Inversions',
    anchor: 'sec-1-1',
    readingMinutes: 8,
    keyConcepts: ['全排列', '逆序与逆序对', '逆序数 τ', '奇偶排列', '对换'],
    formulas: [
      { label: '排列总数', tex: String.raw`n!=n(n-1)\cdots 2\cdot 1` },
      {
        label: '逆序数',
        tex: String.raw`\tau(p)=\#\{(i,j)\mid i<j,\ p_i>p_j\}`,
      },
      { label: '排列的符号', tex: String.raw`\operatorname{sgn}(p)=(-1)^{\tau(p)}` },
    ],
    examFocus: '特殊排列的逆序数通式；判断奇偶性；对换与奇偶性的关系。',
  },
  {
    id: 's2',
    number: '1.2',
    navTitle: 'n 阶行列式的定义',
    title: 'n 阶行列式的定义',
    english: 'Defining the n-th Order Determinant',
    anchor: 'sec-1-2',
    readingMinutes: 16,
    keyConcepts: ['二阶行列式', '三阶行列式', '排列定义', '通项符号', '三角行列式'],
    formulas: [
      {
        label: '二阶行列式',
        tex: String.raw`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`,
      },
      {
        label: 'n 阶行列式',
        tex: String.raw`D=\sum_{p}(-1)^{\tau(p)}a_{1p_1}\cdots a_{np_n}`,
      },
      {
        label: '上三角行列式',
        tex: String.raw`D_{\triangle}=a_{11}a_{22}\cdots a_{nn}`,
      },
    ],
    examFocus: '二阶/三阶直接计算；用定义判断非零项；三角行列式与反对角线行列式。',
  },
  {
    id: 's3',
    number: '1.3',
    navTitle: '行列式的性质',
    title: '行列式的性质',
    english: 'Properties of Determinants',
    anchor: 'sec-1-3',
    readingMinutes: 14,
    keyConcepts: ['转置不变', '交换变号', '倍乘提出', '倍加不变', '按行拆分', '成比例为零'],
    formulas: [
      { label: '转置', tex: String.raw`|A^{T}|=|A|` },
      {
        label: '交换两行',
        tex: String.raw`r_i\leftrightarrow r_j\ \Longrightarrow\ D'=-D`,
      },
      {
        label: '倍乘一行',
        tex: String.raw`r_i\leftarrow k r_i\ \Longrightarrow\ D'=kD`,
      },
      {
        label: '倍加',
        tex: String.raw`r_i\leftarrow r_i+k r_j\ (i\ne j)\ \Longrightarrow\ D'=D`,
      },
      {
        label: '按行拆分',
        tex: String.raw`\begin{vmatrix}\alpha+\beta\\\hline \text{其余行}\end{vmatrix}=\begin{vmatrix}\alpha\\\hline \text{其余行}\end{vmatrix}+\begin{vmatrix}\beta\\\hline \text{其余行}\end{vmatrix}`,
      },
    ],
    examFocus: '用性质化简；按行/列拆分；提公因子；行列和相等；构造成比例行或列。',
  },
  {
    id: 's4',
    number: '1.4',
    navTitle: '行列式按行（列）展开',
    title: '行列式按行（列）展开',
    english: 'Cofactor Expansion',
    anchor: 'sec-1-4',
    readingMinutes: 15,
    keyConcepts: ['余子式 Mᵢⱼ', '代数余子式 Aᵢⱼ', '展开定理', '异乘变零', '递推方法'],
    formulas: [
      { label: '代数余子式', tex: String.raw`A_{ij}=(-1)^{i+j}M_{ij}` },
      {
        label: '按第 i 行展开',
        tex: String.raw`D=\sum_{j=1}^{n}a_{ij}A_{ij}\quad(i=1,\dots,n)`,
      },
      {
        label: '异乘变零',
        tex: String.raw`\sum_{j=1}^{n}a_{kj}A_{ij}=0\quad(k\ne i)`,
      },
      {
        label: '三对角递推',
        tex: String.raw`D_n=(a+b)D_{n-1}-abD_{n-2}`,
      },
    ],
    examFocus: '余子式/代数余子式求值；用替换行把余子式和化为行列式；三对角递推。',
  },
  {
    id: 's5',
    number: '1.5',
    navTitle: '克拉默法则',
    title: '克拉默法则',
    english: "Cramer's Rule",
    anchor: 'sec-1-5',
    readingMinutes: 8,
    keyConcepts: ['系数行列式', '唯一解条件', '齐次方程组有非零解'],
    formulas: [
      {
        label: '克拉默法则（D ≠ 0）',
        tex: String.raw`x_j=\frac{D_j}{D}\quad(j=1,\dots,n)`,
      },
      {
        label: '齐次组有非零解',
        tex: String.raw`D=0`,
      },
    ],
    examFocus: '唯一解条件；用 D、Dⱼ 求 xⱼ；含参数方程组何时有唯一解；齐次非零解判定。',
  },
  {
    id: 's6',
    number: '1.6',
    navTitle: '内容概要与典型例题',
    title: '内容概要与典型例题分析',
    english: 'Chapter Synthesis & Worked Exam Problems',
    anchor: 'sec-1-6',
    readingMinutes: 14,
    keyConcepts: ['知识网络', '方法选择', '特殊结构', '期中题型', '失分点'],
    formulas: [
      {
        label: '三对角通式',
        tex: String.raw`D_n=\begin{cases}\dfrac{a^{n+1}-b^{n+1}}{a-b},&a\ne b\\[6pt](n+1)a^n,&a=b\end{cases}`,
      },
      { label: '行和相等', tex: String.raw`r_1+\cdots+r_n=(s,s,\dots,s)` },
      {
        label: '行和为零',
        tex: String.raw`\sum_{j=1}^{n}a_{ij}=0\ (i=1,\dots,n)\ \Rightarrow\ D=0`,
      },
    ],
    examFocus: '综合计算题的切入点；特殊结构识别；递推书写规范；参数讨论的完整性。',
  },
];

export const chapter2Sections: SectionMeta[] = [
  {
    id: 's1',
    number: '2.1',
    navTitle: '矩阵的概念',
    title: '矩阵的概念',
    english: 'Matrices: Organising Numbers',
    anchor: 'sec-2-1',
    readingMinutes: 10,
    keyConcepts: ['矩阵与数表', '行数与列数', '方阵的阶', '零矩阵与单位矩阵', '对角与三角矩阵', '相等矩阵'],
    formulas: [
      { label: 'm×n 矩阵', tex: String.raw`A=(a_{ij})_{m\times n}` },
      { label: '单位矩阵', tex: String.raw`E_n=\operatorname{diag}(1,1,\dots,1)` },
    ],
    examFocus: '识别矩阵类型与阶数；由方程组/数据表写出矩阵；用相等条件求参数；区分矩阵与行列式。',
  },
  {
    id: 's2',
    number: '2.2',
    navTitle: '矩阵的运算',
    title: '矩阵的运算',
    english: 'Matrix Operations',
    anchor: 'sec-2-2',
    readingMinutes: 22,
    keyConcepts: ['加法与数乘', '矩阵乘法', '行乘列', '维数匹配', '转置', 'AB≠BA'],
    formulas: [
      { label: '乘法', tex: String.raw`(AB)_{ij}=\sum_{k=1}^{s}a_{ik}b_{kj}` },
      { label: '乘积转置', tex: String.raw`(AB)^{T}=B^{T}A^{T}` },
      { label: '结合律', tex: String.raw`(AB)C=A(BC)` },
      { label: '分配律', tex: String.raw`A(B+C)=AB+AC` },
    ],
    examFocus: '矩阵乘法与转置；用运算律化简；秩一矩阵的幂；判断 AB 与 BA 是否相等；矩阵方程配项的基础。',
  },
  {
    id: 's3',
    number: '2.3',
    navTitle: '逆矩阵',
    title: '逆矩阵',
    english: 'Inverse Matrices & Adjugate',
    anchor: 'sec-2-3',
    readingMinutes: 22,
    keyConcepts: ['逆矩阵', '可逆条件', '伴随矩阵 A*', 'AA*=|A|E', 'A⁻¹=A*/|A|', '矩阵方程'],
    formulas: [
      { label: '逆矩阵定义', tex: String.raw`AB=BA=E` },
      { label: '伴随矩阵恒等式', tex: String.raw`AA^{*}=A^{*}A=|A|E` },
      { label: '求逆公式', tex: String.raw`A^{-1}=\frac{1}{|A|}A^{*}\quad(|A|\ne0)` },
      { label: '乘积求逆', tex: String.raw`(AB)^{-1}=B^{-1}A^{-1}` },
      { label: '行列式乘法', tex: String.raw`|AB|=|A||B|` },
    ],
    examFocus: '可逆充要条件；伴随矩阵与 |A*|、|A⁻¹|、||A|A*|；矩阵方程提取公因子；二阶/三阶求逆。',
  },
  {
    id: 's4',
    number: '2.4',
    navTitle: '分块矩阵',
    title: '分块矩阵',
    english: 'Block Matrices',
    anchor: 'sec-2-4',
    readingMinutes: 12,
    keyConcepts: ['分块', '分块加法', '分块乘法', '分块转置', '分块对角矩阵'],
    formulas: [
      { label: '分块乘法', tex: String.raw`C_{ij}=\sum_{k}A_{ik}B_{kj}` },
      { label: '分块转置', tex: String.raw`\begin{pmatrix}A&B\\C&D\end{pmatrix}^{T}=\begin{pmatrix}A^{T}&C^{T}\\B^{T}&D^{T}\end{pmatrix}` },
    ],
    examFocus: '分块尺寸匹配；用分块简化高阶矩阵运算；分块对角矩阵的幂与逆；分块转置顺序。',
  },
  {
    id: 's5',
    number: '2.5',
    navTitle: '矩阵的秩与初等变换',
    title: '矩阵的秩与矩阵的初等变换',
    english: 'Rank & Elementary Transformations',
    anchor: 'sec-2-5',
    readingMinutes: 26,
    keyConcepts: ['k 阶子式', '矩阵的秩', '初等行变换', '行阶梯形', '初等矩阵', '用行变换求逆'],
    formulas: [
      { label: '秩与子式', tex: String.raw`r(A)=\max\{k:\text{存在非零 }k\text{ 阶子式}\}` },
      { label: '初等变换不改变秩', tex: String.raw`r(PAQ)=r(A)` },
      { label: '阶梯形求秩', tex: String.raw`r(A)=\text{阶梯形非零行数}` },
      { label: '可逆的等价条件', tex: String.raw`A\text{ 可逆}\iff |A|\ne0\iff r(A)=n` },
      { label: '初等矩阵', tex: String.raw`E A=\text{对 }A\text{ 作一次初等行变换}` },
    ],
    examFocus: '用初等行变换化阶梯形求秩；含参数秩的讨论；初等矩阵与初等变换对应；[A|E] 求逆；矩阵乘积的秩。',
  },
  {
    id: 's6',
    number: '2.6',
    navTitle: '内容概要与典型例题',
    title: '内容概要与典型例题分析',
    english: 'Chapter Synthesis & Worked Exam Problems',
    anchor: 'sec-2-6',
    readingMinutes: 18,
    keyConcepts: ['知识网络', '公式与条件', '矩阵方程', '伴随矩阵与行列式', '秩与参数', '综合题型'],
    formulas: [
      { label: '伴随矩阵行列式', tex: String.raw`|A^{*}|=|A|^{n-1}` },
      { label: '逆矩阵行列式', tex: String.raw`|A^{-1}|=|A|^{-1}` },
      { label: '乘积的秩', tex: String.raw`r(AB)\le\min\{r(A),r(B)\}` },
      { label: '伴随与逆', tex: String.raw`A^{-1}=\frac{1}{|A|}A^{*}` },
    ],
    examFocus: '矩阵方程；伴随/逆/行列式综合；秩与参数讨论；秩一矩阵的幂；一题多解与步骤分。',
  },
];

const ch1Toc: TocItem[] = [
  { number: '1.1', title: '全排列及其逆序数' },
  {
    number: '1.2',
    title: 'n 阶行列式的定义',
    children: [
      { number: '1.2.1', title: '二元线性方程组与二阶行列式' },
      { number: '1.2.2', title: '三阶行列式' },
      { number: '1.2.3', title: 'n 阶行列式的定义' },
      { number: '1.2.4', title: 'n 阶行列式定义的其他形式' },
    ],
  },
  { number: '1.3', title: '行列式的性质' },
  { number: '1.4', title: '行列式按行（列）展开' },
  { number: '1.5', title: '克拉默法则' },
  {
    number: '1.6',
    title: '内容概要与典型例题分析',
    children: [
      { number: '1.6.1', title: '内容概要' },
      { number: '1.6.2', title: '典型例题分析' },
    ],
  },
];

const ch2Toc: TocItem[] = [
  { number: '2.1', title: '矩阵的概念' },
  {
    number: '2.2',
    title: '矩阵的运算',
    children: [
      { number: '2.2.1', title: '矩阵的加法' },
      { number: '2.2.2', title: '数与矩阵的乘法' },
      { number: '2.2.3', title: '矩阵与矩阵相乘' },
      { number: '2.2.4', title: '矩阵的转置' },
    ],
  },
  { number: '2.3', title: '逆矩阵' },
  {
    number: '2.4',
    title: '分块矩阵',
    children: [
      { number: '2.4.1', title: '分块矩阵的概念' },
      { number: '2.4.2', title: '分块矩阵的运算' },
    ],
  },
  {
    number: '2.5',
    title: '矩阵的秩与矩阵的初等变换',
    children: [
      { number: '2.5.1', title: '矩阵的秩' },
      { number: '2.5.2', title: '矩阵的初等变换' },
      { number: '2.5.3', title: '初等矩阵' },
    ],
  },
  {
    number: '2.6',
    title: '内容概要与典型例题分析',
    children: [
      { number: '2.6.1', title: '内容概要' },
      { number: '2.6.2', title: '典型例题分析' },
    ],
  },
];

export const chapter3Sections: SectionMeta[] = [
  {
    id: 's1',
    number: '3.1',
    navTitle: 'n 维向量空间',
    title: 'n 维向量空间',
    english: 'n-Dimensional Vector Spaces',
    anchor: 'sec-3-1',
    readingMinutes: 10,
    keyConcepts: ['n 维向量', '线性运算', 'R^n', '运算律', '向量空间'],
    formulas: [
      { label: 'n 维向量', tex: String.raw`\boldsymbol{\alpha}=(a_1,a_2,\dots,a_n)^{\mathrm T}` },
      { label: '线性运算', tex: String.raw`k\boldsymbol{\alpha}+l\boldsymbol{\beta}=(ka_1+lb_1,\dots,ka_n+lb_n)^{\mathrm T}` },
    ],
    examFocus: '向量相等求参数；线性运算的逐分量计算；用向量表示实际数据；判断运算是否有意义与所属 R^n。',
  },
  {
    id: 's2',
    number: '3.2',
    navTitle: '向量组的线性相关性',
    title: '向量组的线性相关性',
    english: 'Linear Dependence of Vector Groups',
    anchor: 'sec-3-2',
    readingMinutes: 32,
    keyConcepts: ['线性组合与线性表示', '向量组等价', '线性相关与线性无关', '秩判定法', '正交向量组'],
    formulas: [
      { label: '线性表示', tex: String.raw`\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m` },
      { label: '线性相关', tex: String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol{0}\quad(k_i\text{ 不全为 }0)` },
      { label: '相关性判定', tex: String.raw`\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m\text{ 相关}\iff r(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m)<m` },
      { label: '正交化', tex: String.raw`\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\frac{(\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1` },
    ],
    examFocus: '线性表示与等价；用定义/行列式/行变换判断相关与无关；含参数讨论；求非零线性关系；正交化与正交组无关。',
  },
  {
    id: 's3',
    number: '3.3',
    navTitle: '向量组的秩',
    title: '向量组的秩',
    english: 'Rank of Vector Groups',
    anchor: 'sec-3-3',
    readingMinutes: 24,
    keyConcepts: ['极大无关组', '向量组的秩', '行秩与列秩', '主元列', '行秩 = 列秩'],
    formulas: [
      { label: '极大无关组', tex: String.raw`\boldsymbol{\alpha}_{i_1},\dots,\boldsymbol{\alpha}_{i_r}\ \text{无关，且原组可由它们表示}` },
      { label: '行秩 = 列秩', tex: String.raw`r_{\text{行}}(A)=r_{\text{列}}(A)=r(A)` },
      { label: '向量组的秩', tex: String.raw`r(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m)=r(A),\quad A=(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m)` },
    ],
    examFocus: '求极大无关组并表示其余向量；行秩与列秩的计算；含参数向量组的秩；用秩证明等价/表示关系。',
  },
  {
    id: 's4',
    number: '3.4',
    navTitle: '向量空间的基、维数与坐标',
    title: '向量空间的基、维数与坐标',
    english: 'Basis, Dimension and Coordinates',
    anchor: 'sec-3-4',
    readingMinutes: 18,
    keyConcepts: ['向量空间与子空间', '基', '维数', '坐标', '标准基', '正交基'],
    formulas: [
      { label: '基', tex: String.raw`\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n\ \text{线性无关且生成 }V` },
      { label: '坐标', tex: String.raw`\boldsymbol{\alpha}=x_1\boldsymbol{\varepsilon}_1+\cdots+x_n\boldsymbol{\varepsilon}_n` },
      { label: '维数 = 秩', tex: String.raw`\dim L(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m)=r(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m)` },
      { label: '正交基坐标', tex: String.raw`x_i=\frac{(\boldsymbol{\alpha},\boldsymbol{\varepsilon}_i)}{(\boldsymbol{\varepsilon}_i,\boldsymbol{\varepsilon}_i)}` },
    ],
    examFocus: '判断基并求维数；求由向量组生成的子空间的基；在标准基/非标准基/正交基下求坐标；含参数基的讨论。',
  },
  {
    id: 's5',
    number: '3.5',
    navTitle: '内容概要与典型例题分析',
    title: '内容概要与典型例题分析',
    english: 'Chapter Synthesis & Worked Exam Problems',
    anchor: 'sec-3-5',
    readingMinutes: 18,
    keyConcepts: ['知识网络', '方法选择', '综合例题', '步骤规范', '失分点'],
    formulas: [
      { label: '相关 ⇔ 有非零关系', tex: String.raw`\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m\text{ 相关}\iff \exists\,c\ne\boldsymbol{0},\ \sum c_i\boldsymbol{\alpha}_i=\boldsymbol{0}` },
      { label: '基与坐标', tex: String.raw`\boldsymbol{\alpha}=(\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_n)\boldsymbol{x},\quad \boldsymbol{x}\text{ 唯一}` },
    ],
    examFocus: '含参数相关/无关讨论；表示与等价证明；求秩与极大无关组；基/维数/坐标；正交化；综合步骤分。',
  },
];

export const chapter4Sections: SectionMeta[] = ['高斯消元法','齐次线性方程组','非齐次线性方程组','投入产出数学模型','内容概要与典型例题分析'].map((title,i)=>({
  id: `s${i+1}`, number: `4.${i+1}`, navTitle:title, title, anchor:`sec-4-${i+1}`, readingMinutes:[35,30,25,15,30][i],
  keyConcepts:[['增广矩阵','主元','秩判定'],['基础解系','自由变量','解空间'],['特解','平移','通解'],['直接消耗系数','最终需求','平衡方程'],['参数讨论','方法选择','知识联系']][i],
  formulas:[{label:'核心关系',tex:['Ax=b','\\dim\\ker A=n-r(A)','x=p+z,\\ Az=0','(I-C)x=d','r(A)=r(A,b)'][i]}]
}));

export const chapter5Sections: SectionMeta[] = ['特征值与特征向量','相似矩阵','二次型及其标准形','正定二次型','内容概要与典型例题分析'].map((title,i)=>({
  id: `s${i+1}`, number: `5.${i+1}`, navTitle:title, title, anchor:`sec-5-${i+1}`, readingMinutes:[30,35,30,25,15][i],
  keyConcepts:[['特征方向','特征空间'],['换基','对角化','标准正交基'],['交叉项','合同','配方'],['惯性','正定'],['方法选择','跨章复习']][i],
  formulas:[{label:'核心关系',tex:[String.raw`Av=\lambda v`,String.raw`AP=PD`,String.raw`B=P^TAP`,String.raw`\Delta_k>0`,String.raw`Q^TAQ=D`][i]}]
}));

export const chapters: ChapterMeta[] = [
  {
    id: 1,
    slug: 'determinants',
    label: '第一章',
    title: '行列式',
    english: 'Determinants',
    status: 'complete',
    statusLabel: '已完整编写',
    blurb:
      '从一次线性变换把单位正方形“拉”成平行四边形开始，我们把面积的变化写成一个数；再把这种算法从二阶、三阶推广到 n 阶。',
    toc: ch1Toc,
    sections: chapter1Sections,
  },
  {
    id: 2,
    slug: 'matrices',
    label: '第二章',
    title: '矩阵',
    english: 'Matrices',
    status: 'complete',
    statusLabel: '已完整编写',
    blurb:
      '行列式是一个数，矩阵则是一张“变换的说明书”。这一章把数表变成可以相加、相乘、求逆的对象，并引出矩阵的秩与初等变换。',
    bridge: [
      '第一章的行列式将升级为矩阵的行列式：|AB| = |A||B|、|A⁻¹| = |A|⁻¹、|A*| = |A|ⁿ⁻¹ 都会在这里得到解释。',
      '期中试卷中的伴随矩阵、矩阵方程、逆矩阵与秩，属于本章范围；第一章只做必要的前置铺垫。',
    ],
    questions: [
      '矩阵乘法为什么是“行乘列”，而不是对应元素相乘？',
      '一个矩阵在什么条件下可逆？逆矩阵如何求？',
      '矩阵的秩到底在数什么？初等行变换为什么能同时用于求秩、求逆和解方程？',
      '伴随矩阵、转置与行列式之间有哪些恒等式？',
    ],
    toc: ch2Toc,
    sections: chapter2Sections,
  },
  {
    id: 3,
    slug: 'vector-spaces',
    label: '第三章',
    title: '向量空间',
    english: 'Vector Spaces',
    status: 'complete',
    statusLabel: '已完整编写',
    blurb:
      '把“方向”和“伸缩”从箭头中抽象出来：什么时候一组向量能撑起整个空间？什么时候其中一个只是其余向量的组合？',
    bridge: [
      '第一章行列式为零，在这里获得新的解释：一组向量线性相关，或一个方阵把空间“压扁”了。',
      '第二章用子式定义的矩阵秩，在这里统一为“行秩 = 列秩”，并成为基、维数与坐标的计算工具。',
    ],
    questions: [
      '一组向量“线性相关”在几何上到底是什么意思？',
      '什么是极大无关组？向量组的秩与矩阵的秩为什么是同一件事？',
      '基、维数与坐标：为什么同一组向量换一组基，坐标会变？',
      '正交向量组有什么好处？如何把一组向量正交化？',
    ],
    toc: [
      { number: '3.1', title: 'n 维向量空间' },
      {
        number: '3.2',
        title: '向量组的线性相关性',
        children: [
          { number: '3.2.1', title: '向量的线性表示与向量组等价' },
          { number: '3.2.2', title: '向量组的线性相关与线性无关' },
          { number: '3.2.3', title: '向量组的线性相关性的确定' },
          { number: '3.2.4', title: '正交向量组' },
        ],
      },
      {
        number: '3.3',
        title: '向量组的秩',
        children: [
          { number: '3.3.1', title: '向量组的极大无关组与秩' },
          { number: '3.3.2', title: '矩阵的行秩与列秩' },
        ],
      },
      { number: '3.4', title: '向量空间的基、维数与坐标' },
      {
        number: '3.5',
        title: '内容概要与典型例题分析',
        children: [
          { number: '3.5.1', title: '内容概要' },
          { number: '3.5.2', title: '典型例题分析' },
        ],
      },
    ],
    sections: chapter3Sections,
  },
  {
    id: 4,
    slug: 'linear-systems',
    label: '第四章',
    title: '线性方程组',
    english: 'Linear Systems',
    status: 'complete',
    statusLabel: '可阅读 · 原文待核对',
    blurb:
      '回到一切开始的地方：方程组什么时候有解？有多少解？如何把解写成一个清晰的结构？',
    bridge: [
      '第一章的克拉默法则只解决“方程个数 = 未知量个数且 D ≠ 0”的特例；本章的高斯消元法处理一般情形。',
      '齐次、非齐次方程组的通解，是矩阵秩与向量线性相关性的直接应用。',
    ],
    questions: [
      '高斯消元法为什么不会改变方程组的解集？',
      '齐次方程组为什么一定有零解？什么时候会有非零解？',
      '非齐次方程组无解、有唯一解、有无穷多解，分别对应秩的什么关系？',
      '投入产出模型如何写成一个线性方程组？',
    ],
    plan: [
      '用消元步骤动画与增广矩阵编辑器展示“同解变形”。',
      '用二维直线/三维平面图示区分无解、唯一解、无穷多解。',
      '保留足够的纸笔消元题，训练通解的标准写法。',
    ],
    toc: [
      { number: '4.1', title: '高斯消元法' },
      { number: '4.2', title: '齐次线性方程组' },
      { number: '4.3', title: '非齐次线性方程组' },
      {
        number: '4.4',
        title: '投入产出数学模型',
        children: [
          { number: '4.4.1', title: '投入产出模型' },
          { number: '4.4.2', title: '直接消耗系数' },
          { number: '4.4.3', title: '投入产出分析' },
        ],
      },
      {
        number: '4.5',
        title: '内容概要与典型例题分析',
        children: [
          { number: '4.5.1', title: '内容概要' },
          { number: '4.5.2', title: '典型例题分析' },
        ],
      },
    ],
    sections: chapter4Sections,
  },
  {
    id: 5,
    slug: 'similarity-quadratic-forms',
    label: '第五章',
    title: '相似矩阵与二次型',
    english: 'Similarity & Quadratic Forms',
    status: 'complete',
    statusLabel: '可阅读 · 原文待核对',
    blurb:
      '有些方向在变换下只被拉长、不被扭转。找到这些方向，复杂的变换就能被化成简单的对角形；二次型也随之被看透。',
    bridge: [
      '第一章的行列式会用来求特征多项式 |λE − A|；行列式为零的变换，会有特征值 0。',
      '第五章把前面的矩阵、向量、方程组与行列式汇合：相似、对角化、实对称矩阵、二次型与正定性。',
    ],
    questions: [
      '哪些向量在变换后方向不变，只被伸缩？如何求特征值与特征向量？',
      '矩阵相似意味着什么？什么时候可以对角化？',
      '实对称矩阵为什么可以正交对角化？',
      '二次型如何化为标准形？如何判断正定？',
    ],
    plan: [
      '用二维变换与可拖动向量演示特征方向；用等高线展示二次型。',
      '配套特征值、相似对角化、正定判定的分层题与综合题。',
      '把行列式 |λE − A| 与第一章内容显式连接。',
    ],
    toc: [
      {
        number: '5.1',
        title: '特征值与特征向量',
        children: [
          { number: '5.1.1', title: '特征值与特征向量的基本概念' },
          { number: '5.1.2', title: '特征值与特征向量的性质' },
        ],
      },
      {
        number: '5.2',
        title: '相似矩阵',
        children: [
          { number: '5.2.1', title: '相似矩阵的概念和性质' },
          { number: '5.2.2', title: '方阵对角化' },
          { number: '5.2.3', title: '实对称矩阵对角化' },
        ],
      },
      {
        number: '5.3',
        title: '二次型及其标准形',
        children: [
          { number: '5.3.1', title: '二次型的基本概念' },
          { number: '5.3.2', title: '线性变换' },
          { number: '5.3.3', title: '二次型的标准形' },
        ],
      },
      {
        number: '5.4',
        title: '正定二次型',
        children: [
          { number: '5.4.1', title: '惯性定理与规范形' },
          { number: '5.4.2', title: '二次型的有定性' },
        ],
      },
      {
        number: '5.5',
        title: '内容概要与典型例题分析',
        children: [
          { number: '5.5.1', title: '内容概要' },
          { number: '5.5.2', title: '典型例题分析' },
        ],
      },
    ],
    sections: chapter5Sections,
  },
];

export function getChapter(id: number): ChapterMeta | undefined {
  return chapters.find((chapter) => chapter.id === id);
}

export function getChapterSections(chapterId: number): SectionMeta[] {
  return getChapter(chapterId)?.sections ?? [];
}

export const sectionByAnchor: Record<string, SectionMeta> = Object.fromEntries(
  [...chapter1Sections, ...chapter2Sections, ...chapter3Sections, ...chapter4Sections, ...chapter5Sections].map((section) => [section.anchor, section]),
);

export const chapter1Opening = {
  id: 'opener',
  anchor: 'opener',
  navTitle: '本章导读',
  title: '行列式',
  readingMinutes: 8,
  keyConcepts: ['面积与有向面积', '从二阶到 n 阶', '性质与展开', '克拉默法则'],
};

export const chapter2Opening = {
  id: 'opener',
  anchor: 'opener',
  navTitle: '本章导读',
  title: '矩阵',
  readingMinutes: 10,
  keyConcepts: ['矩阵与变换', '行乘列', '逆矩阵与伴随', '秩与初等变换'],
};

export const chapter3Opening = {
  id: 'opener',
  anchor: 'opener',
  navTitle: '本章导读',
  title: '向量空间',
  readingMinutes: 12,
  keyConcepts: ['线性组合与表示', '线性相关', '极大无关组与秩', '基、维数与坐标', '正交向量组'],
};

export function getChapterOpening(chapterId: number) {
  if (chapterId === 1) return chapter1Opening;
  if (chapterId === 2) return chapter2Opening;
  if (chapterId === 3) return chapter3Opening;
  if (chapterId === 5) return { ...chapter3Opening, title: "相似矩阵与二次型", keyConcepts: ["特征空间", "对角化", "二次型"] };
  if (chapterId === 4) return { ...chapter3Opening, title: "线性方程组", keyConcepts: ["解的判定", "基础解系", "通解"] };
  return null;
}

/** URL base for a chapter's reading page. Chapter 1 lives at "/". */
export function getChapterBasePath(chapterId: number): string {
  return chapterId === 1 ? '/' : `/chapter/${chapterId}`;
}

export function getChapterUtilityPaths(chapterId: number): { practice: string; exam: string } {
  if (chapterId === 1) return { practice: '/practice', exam: '/exam' };
  return { practice: `/chapter/${chapterId}/practice`, exam: `/chapter/${chapterId}/exam` };
}
