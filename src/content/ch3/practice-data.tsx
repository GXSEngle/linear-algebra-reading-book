import type { Question, WrittenQuestion } from '@/components/quiz/types';
import { Eq, M } from '@/components/ui/Tex';

export interface PracticeLayer {
  code: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  title: string;
  strategy: string;
  meta: string;
  questions: Question[];
  written: WrittenQuestion[];
}

/* ------------------------------------------------------------------ L1 */

const L1_QUESTIONS: Question[] = [
  {
    id: 'ch3-practice-l1-1',
    type: 'single',
    layer: 'L1',
    tag: '相关性的定义',
    prompt: (
      <>
        设向量组 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性相关，则下列结论正确的是（　）。
      </>
    ),
    options: [
      <>其中必有一个向量是零向量。</>,
      <>其中至少有一个向量可由其余两个向量线性表示。</>,
      <>其中任意两个向量都线性相关。</>,
      <>
        由它们构成的向量组的秩必为 <M>3</M>。
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          线性相关指存在不全为零的 <M>{String.raw`k_1,k_2,k_3`}</M>，使{' '}
          <M>{String.raw`k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0`}</M>。取一个非零系数（例如{' '}
          <M>{String.raw`k_3\ne0`}</M>），把其余项移到右边再除以 <M>{String.raw`k_3`}</M>，就得到{' '}
          <M>{String.raw`\alpha_3`}</M> 由另外两个向量线性表示，所以 B 正确。
        </p>
        <p>
          A 错：<M>{String.raw`(1,0),(0,1),(1,1)`}</M> 线性相关，但没有零向量。C 错：其中取{' '}
          <M>{String.raw`(1,0)`}</M> 与 <M>{String.raw`(0,1)`}</M> 就线性无关。D 错：相关说明秩小于向量个数，
          三个向量相关时秩只能小于 <M>3</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“线性相关”理解成“必含零向量”或“任意部分都相关”；相关的严格含义只是“存在一个非零线性关系”。
      </>
    ),
  },
  {
    id: 'ch3-practice-l1-2',
    type: 'multiple',
    layer: 'L1',
    tag: '性质辨析',
    prompt: (
      <>
        下列关于向量组的说法中，正确的有（　）。
      </>
    ),
    options: [
      <>
        若向量组 I 可由向量组 II 线性表示，则 <M>{String.raw`r(\mathrm{I})\le r(\mathrm{II})`}</M>。
      </>,
      <>若向量组 I 与向量组 II 等价，则它们的秩相等。</>,
      <>两两正交的非零向量组必线性无关。</>,
      <>线性无关向量组的任意部分组也线性无关。</>,
      <>向量组的极大无关组是唯一的。</>,
    ],
    correct: [0, 1, 2, 3],
    explanation: (
      <>
        <p>
          A 正确：II 的极大无关组可以表示 II 的全部向量，进而表示 I 的全部向量，所以 I 的秩不超过 II 的秩。
        </p>
        <p>
          B 正确：等价是相互表示，两个方向各得一个秩的不等式。C 正确：对等式两边与其中一个向量作内积，可推出系数全为零。
          D 正确：无关组的任何部分组都不可能满足一个非零线性关系。
        </p>
        <p>
          E 错：极大无关组只保证所含向量个数等于秩，并不唯一。例如{' '}
          <M>{String.raw`(1,0),(0,1),(1,1)`}</M> 中，<M>{String.raw`\{(1,0),(0,1)\}`}</M> 与{' '}
          <M>{String.raw`\{(1,0),(1,1)\}`}</M> 都是极大无关组。
        </p>
      </>
    ),
    pitfall: (
      <>
        记住的是“等价 ⇒ 秩相等”，但“秩相等 ⇏ 等价”；“极大无关组不唯一，但所含向量个数固定”。
      </>
    ),
  },
  {
    id: 'ch3-practice-l1-3',
    type: 'boolean',
    layer: 'L1',
    tag: '部分与整体',
    prompt: (
      <>
        若向量组 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3,\alpha_4`}</M> 线性相关，则它的任意部分组都线性相关。
      </>
    ),
    answer: false,
    explanation: (
      <>
        <p>
          正确的是“部分相关 ⇒ 整体相关”，反过来不成立。反例：在 <M>{String.raw`\mathbb{R}^2`}</M> 中取{' '}
          <M>{String.raw`\alpha_1=(1,0),\ \alpha_2=(0,1),\ \alpha_3=(1,1),\ \alpha_4=(2,0)`}</M>。四个向量总量超过维数，
          整组线性相关；但部分组 <M>{String.raw`\alpha_1,\alpha_2`}</M> 线性无关。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“整体相关”与“部分相关”的推出方向记反；判断部分组时要回到定义，不能由整组相关直接下结论。
      </>
    ),
  },
  {
    id: 'ch3-practice-l1-4',
    type: 'single',
    layer: 'L1',
    tag: '基与维数',
    prompt: (
      <>
        设 <M>V</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 的一个 2 维子空间，则下列说法<strong>错误</strong>的是（　）。
      </>
    ),
    options: [
      <>
        <M>V</M> 的任意一个基都恰含 2 个向量。
      </>,
      <>
        <M>V</M> 中任意 3 个向量必线性相关。
      </>,
      <>
        <M>V</M> 中任意两个线性无关的向量都构成 <M>V</M> 的一组基。
      </>,
      <>
        <M>V</M> 中任意两个向量都线性无关。
      </>,
    ],
    correct: 3,
    explanation: (
      <>
        <p>
          A 正确：基所含向量个数就是维数 2。B 正确：<M>V</M> 的维数为 2，任意 3 个向量必相关。C 正确：两个线性无关的向量张成一个 2
          维子空间，它包含于 <M>V</M> 且维数与 <M>V</M> 相同，所以就是 <M>V</M>。
        </p>
        <p>
          D 错：零向量与任何向量都线性相关，<M>V</M> 中的两个成比例向量也线性相关。维数是 2 不表示其中任意两个向量都无关。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“维数为 2”与“任意两个向量都线性无关”混为一谈；基必须是线性无关组，不是随便取够个数。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L2 */

const L2_QUESTIONS: Question[] = [
  {
    id: 'ch3-practice-l2-1',
    type: 'matrix',
    layer: 'L2',
    tag: '向量的线性运算',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(1,2,0)^{T}`}</M>，<M>{String.raw`\alpha_2=(0,1,1)^{T}`}</M>，求{' '}
        <M>{String.raw`2\alpha_1-\alpha_2`}</M>（按列向量填写）。
      </>
    ),
    rows: 3,
    cols: 1,
    answer: [[2], [3], [-1]],
    prefix: <M>{String.raw`2\alpha_1-\alpha_2=`}</M>,
    explanation: (
      <>
        <p>
          数乘逐分量进行：<M>{String.raw`2\alpha_1=(2,4,0)^{T}`}</M>。再逐分量相减：
        </p>
        <Eq>{String.raw`2\alpha_1-\alpha_2=\begin{pmatrix}2\\4\\0\end{pmatrix}-\begin{pmatrix}0\\1\\1\end{pmatrix}=\begin{pmatrix}2\\3\\-1\end{pmatrix}.`}</Eq>
      </>
    ),
    pitfall: (
      <>
        数乘时只乘了第一个分量，或相减时忘记 <M>{String.raw`0-1=-1`}</M>；线性运算必须每个分量都参与。
      </>
    ),
  },
  {
    id: 'ch3-practice-l2-2',
    type: 'numeric',
    layer: 'L2',
    tag: '向量组的秩',
    prompt: (
      <>
        设 <M>{String.raw`A=\begin{pmatrix}1&2&3\\2&4&6\\1&1&0\end{pmatrix}`}</M>，以 <M>A</M> 的列向量为向量组，则该向量组的秩为（　）。
      </>
    ),
    prefix: <M>{String.raw`r=`}</M>,
    answer: 2,
    explanation: (
      <>
        <p>
          <M>A</M> 的列向量为 <M>{String.raw`(1,2,1)^{T}`}</M>、<M>{String.raw`(2,4,1)^{T}`}</M>、<M>{String.raw`(3,6,0)^{T}`}</M>。
          第 2 行是第 1 行的 2 倍，作初等行变换 <M>{String.raw`r_2-2r_1`}</M> 后，非零行为{' '}
          <M>{String.raw`(1,2,3)`}</M> 与 <M>{String.raw`(1,1,0)`}</M>，它们不成比例，所以 <M>{String.raw`r(A)=2`}</M>。
        </p>
        <p>
          也可以看列关系：<M>{String.raw`\alpha_2-2\alpha_1=(0,0,-1)^{T}`}</M>，<M>{String.raw`\alpha_3-3\alpha_1=(0,0,-3)^{T}`}</M>，
          后两列都在 <M>{String.raw`\alpha_1`}</M> 与 <M>{String.raw`\alpha_2-2\alpha_1`}</M> 张成的空间中，且这两个向量线性无关，故秩为 2。
        </p>
      </>
    ),
    pitfall: (
      <>
        把矩阵的秩与“向量组中向量的个数”混淆；秩 2 表示极大无关组含 2 个向量，不表示只有 2 个向量。
      </>
    ),
  },
  {
    id: 'ch3-practice-l2-3',
    type: 'multiNumeric',
    layer: 'L2',
    tag: '基与坐标',
    prompt: (
      <>
        设 <M>{String.raw`b_1=(1,2),\ b_2=(2,3)`}</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的一组基，则向量{' '}
        <M>{String.raw`v=(4,7)`}</M> 在该基下的坐标为 <M>{String.raw`(c_1,c_2)=`}</M>。
      </>
    ),
    blanks: [
      { answer: 2, prefix: <M>{String.raw`c_1=`}</M>, placeholder: '填数值' },
      { answer: 1, prefix: <M>{String.raw`c_2=`}</M>, placeholder: '填数值' },
    ],
    explanation: (
      <>
        <p>
          设 <M>{String.raw`c_1b_1+c_2b_2=v`}</M>，即
        </p>
        <Eq>{String.raw`c_1(1,2)+c_2(2,3)=(4,7)\ \Longrightarrow\ \begin{cases}c_1+2c_2=4,\\2c_1+3c_2=7.\end{cases}`}</Eq>
        <p>
          解得 <M>{String.raw`c_1=2,\ c_2=1`}</M>。回验：<M>{String.raw`2(1,2)+1(2,3)=(4,7)`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        坐标要与基向量的顺序对应（本题先 <M>{String.raw`b_1`}</M> 后 <M>{String.raw`b_2`}</M>）；求出后一定按{' '}
        <M>{String.raw`c_1b_1+c_2b_2`}</M> 回验。
      </>
    ),
  },
  {
    id: 'ch3-practice-l2-4',
    type: 'numeric',
    layer: 'L2',
    tag: '正交投影',
    prompt: (
      <>
        设 <M>{String.raw`\alpha=(1,2,0),\ \beta=(2,1,0)`}</M>，则 <M>{String.raw`\alpha`}</M> 在{' '}
        <M>{String.raw`\beta`}</M> 上的投影向量的第一分量为（　）。
      </>
    ),
    prefix: <span>投影向量的第一分量 =</span>,
    answer: 1.6,
    answerText: <M>{String.raw`\dfrac85`}</M>,
    explanation: (
      <>
        <p>
          投影向量为 <M>{String.raw`\dfrac{\alpha\cdot\beta}{\beta\cdot\beta}\beta`}</M>。先算{' '}
          <M>{String.raw`\alpha\cdot\beta=1\cdot2+2\cdot1+0\cdot0=4`}</M>，<M>{String.raw`\beta\cdot\beta=2^2+1^2=5`}</M>，
          所以
        </p>
        <Eq>{String.raw`\operatorname{proj}_{\beta}\alpha=\frac45(2,1,0)=\left(\frac85,\frac45,0\right).`}</Eq>
        <p>
          第一分量为 <M>{String.raw`\dfrac85`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        不要漏除 <M>{String.raw`\beta\cdot\beta`}</M>，也不要把投影向量写成 <M>{String.raw`(\alpha\cdot\beta)\beta`}</M>；
        投影系数是 <M>{String.raw`\dfrac45`}</M>，投影向量还要再乘 <M>{String.raw`\beta`}</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L3 */

const L3_QUESTIONS: Question[] = [
  {
    id: 'ch3-practice-l3-1',
    type: 'single',
    layer: 'L3',
    tag: '表示与秩',
    prompt: (
      <>
        设向量组 I 可由向量组 II 线性表示，则下列结论正确的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`r(\mathrm{I})\le r(\mathrm{II})`}</M>
      </>,
      <>
        <M>{String.raw`r(\mathrm{I})\ge r(\mathrm{II})`}</M>
      </>,
      <>
        <M>{String.raw`r(\mathrm{I})=r(\mathrm{II})`}</M>
      </>,
      <>向量组 I 与向量组 II 等价。</>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          取 II 的一个极大无关组，它可以表示 II 的全部向量；由表示的传递性，它也能表示 I 的全部向量。因此 I 的秩不超过这个极大无关组的向量个数，即不超过{' '}
          <M>{String.raw`r(\mathrm{II})`}</M>。
        </p>
        <p>
          反例：I 取 <M>{String.raw`\{(1,0)\}`}</M>，II 取 <M>{String.raw`\{(1,0),(0,1)\}`}</M>。I 可由 II 表示，
          但 <M>{String.raw`r(\mathrm{I})=1<2=r(\mathrm{II})`}</M>，且两组不等价。所以 B、C、D 不一定成立。
        </p>
      </>
    ),
    pitfall: (
      <>
        单向表示只能得到秩的不等式，不能推出秩相等，也不能推出等价；等价必须能相互表示。
      </>
    ),
  },
  {
    id: 'ch3-practice-l3-2',
    type: 'multiNumeric',
    layer: 'L3',
    tag: '含参数的秩',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(1,2,0)^{T},\ \alpha_2=(2,1,1)^{T},\ \alpha_3=(1,a,1)^{T}`}</M>。当{' '}
        <M>a=-1</M> 时，<M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3)=`}</M>；当 <M>a=0</M> 时，
        <M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3)=`}</M>。
      </>
    ),
    blanks: [
      { answer: 2, prefix: <span>a = −1 时 r = </span>, placeholder: '填数值' },
      { answer: 3, prefix: <span>a = 0 时 r = </span>, placeholder: '填数值' },
    ],
    explanation: (
      <>
        <p>
          以三个向量为列作矩阵，计算行列式：
        </p>
        <Eq>{String.raw`\begin{vmatrix}1&2&1\\2&1&a\\0&1&1\end{vmatrix}=-(a+1).`}</Eq>
        <p>
          当 <M>a=-1</M> 时行列式为 0，且 <M>{String.raw`\alpha_1,\alpha_2`}</M> 不成比例（看前两个分量），所以秩为 2；
          实际上 <M>{String.raw`\alpha_3=\alpha_2-\alpha_1`}</M>。当 <M>a=0</M> 时行列式为 <M>-1\ne0</M>，三个向量线性无关，秩为 3。
        </p>
      </>
    ),
    pitfall: (
      <>
        行列式为 0 只说明秩小于 3，还要检查秩究竟是 2 还是 1；本题 <M>{String.raw`\alpha_1,\alpha_2`}</M> 不成比例，所以秩为 2。
      </>
    ),
  },
  {
    id: 'ch3-practice-l3-3',
    type: 'expression',
    layer: 'L3',
    tag: '维数与线性相关性',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1,\alpha_2,\ldots,\alpha_m`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 中的向量组，且{' '}
        <M>{String.raw`m>n`}</M>。这 <M>m</M> 个向量必线性相关，它们的秩 <M>r</M> 的最大可能值为（用 <M>n</M> 表示）。
      </>
    ),
    expected: 'n',
    placeholder: '用 n 表示',
    answerText: <M>n</M>,
    explanation: (
      <>
        <p>
          <M>{String.raw`\mathbb{R}^n`}</M> 中向量组的秩不超过所在空间的维数，所以 <M>{String.raw`r\le n`}</M>。
          这个上界可以达到：取 <M>n</M> 个线性无关的向量，再任意添入第 <M>{String.raw`n+1`}</M> 个向量（例如零向量），整组仍相关，但秩为 <M>n</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        误把“整体相关”当成“秩至多 <M>n-1</M>”。相关只表示不能有 <M>m</M> 个无关向量；当 <M>{String.raw`m>n`}</M> 时，秩仍可能等于 <M>n</M>。
      </>
    ),
  },
  {
    id: 'ch3-practice-l3-4',
    type: 'order',
    layer: 'L3',
    tag: '施密特正交化步骤',
    prompt: (
      <>
        将下列施密特正交化的步骤按正确顺序排列（　）。
      </>
    ),
    items: [
      <>
        取 <M>{String.raw`\beta_1=\alpha_1`}</M>。
      </>,
      <>
        计算 <M>{String.raw`\beta_2=\alpha_2-\dfrac{\alpha_2\cdot\beta_1}{\beta_1\cdot\beta_1}\beta_1`}</M>。
      </>,
      <>
        计算{' '}
        <M>{String.raw`\beta_3=\alpha_3-\dfrac{\alpha_3\cdot\beta_1}{\beta_1\cdot\beta_1}\beta_1-\dfrac{\alpha_3\cdot\beta_2}{\beta_2\cdot\beta_2}\beta_2`}</M>。
      </>,
      <>
        若需要标准正交基，再把 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 分别除以各自的长度。
      </>,
    ],
    correctOrder: [0, 1, 2, 3],
    startOrder: [2, 0, 3, 1],
    hint: (
      <>
        每个 <M>{String.raw`\beta_k`}</M> 都要减去它在已经得到的 <M>{String.raw`\beta_1,\ldots,\beta_{k-1}`}</M> 上的投影。
      </>
    ),
    explanation: (
      <>
        <p>
          顺序是先取 <M>{String.raw`\beta_1=\alpha_1`}</M>，再依次求 <M>{String.raw`\beta_2`}</M>、<M>{String.raw`\beta_3`}</M>，
          最后才单位化。求 <M>{String.raw`\beta_3`}</M> 时必须使用已经正交化好的 <M>{String.raw`\beta_1,\beta_2`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        求 <M>{String.raw`\beta_3`}</M> 时误用 <M>{String.raw`\alpha_1,\alpha_2`}</M> 代替 <M>{String.raw`\beta_1,\beta_2`}</M>，
        或者把分母写成 <M>{String.raw`\beta_i\cdot\beta_j`}</M>；分母是 <M>{String.raw`\beta_i\cdot\beta_i`}</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L4 */

const L4_QUESTIONS: Question[] = [
  {
    id: 'ch3-practice-l4-1',
    type: 'single',
    layer: 'L4',
    tag: '极大无关组',
    prompt: (
      <>
        设向量组 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 的秩为 <M>r</M>，则下列说法<strong>错误</strong>的是（　）。
      </>
    ),
    options: [
      <>
        该向量组的极大无关组含 <M>r</M> 个向量。
      </>,
      <>该向量组的极大无关组可能不唯一。</>,
      <>
        该向量组中任意 <M>r</M> 个向量都构成一个极大无关组。
      </>,
      <>该向量组可由它的任意一个极大无关组线性表示。</>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          A 是秩的定义；B 正确，极大无关组只固定所含个数；D 是极大无关组的性质。
        </p>
        <p>
          C 错：秩为 <M>r</M> 只保证存在 <M>r</M> 个线性无关的向量，并不保证任意 <M>r</M> 个都无关。例如{' '}
          <M>{String.raw`\alpha_1=(1,0,0),\ \alpha_2=(2,0,0),\ \alpha_3=(0,1,0)`}</M> 的秩为 2，
          但取前两个时它们线性相关，不能构成极大无关组。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“存在 <M>r</M> 个无关向量”误记为“任意 <M>r</M> 个都无关”；极大无关组不唯一，但每个极大无关组都含 <M>r</M> 个向量。
      </>
    ),
  },
  {
    id: 'ch3-practice-l4-2',
    type: 'matrix',
    layer: 'L4',
    tag: '行最简形与主元列',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(1,2,0)^{T},\ \alpha_2=(2,4,0)^{T},\ \alpha_3=(0,1,1)^{T},\ \alpha_4=(1,3,1)^{T}`}</M>。
        以它们为列构成矩阵 <M>A</M>，求 <M>A</M> 的行最简形 <M>R</M>。
      </>
    ),
    rows: 3,
    cols: 4,
    answer: [
      [1, 2, 0, 1],
      [0, 0, 1, 1],
      [0, 0, 0, 0],
    ],
    prefix: <M>{String.raw`R=`}</M>,
    explanation: (
      <>
        <p>
          以列向量排成矩阵：
        </p>
        <Eq>{String.raw`A=\begin{pmatrix}1&2&0&1\\2&4&1&3\\0&0&1&1\end{pmatrix}.`}</Eq>
        <p>
          作 <M>{String.raw`r_2-2r_1`}</M> 得 <M>{String.raw`(0,0,1,1)`}</M>，再作 <M>{String.raw`r_3-r_2`}</M> 得零行，故
        </p>
        <Eq>{String.raw`R=\begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&0&0\end{pmatrix}.`}</Eq>
        <p>
          主元列是第 1、3 列，所以 <M>{String.raw`\{\alpha_1,\alpha_3\}`}</M> 是一个极大无关组；<M>{String.raw`\alpha_2=2\alpha_1`}</M>，
          <M>{String.raw`\alpha_4=\alpha_1+\alpha_3`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        行最简形的主元列要回到<strong>原向量组</strong>去取列标号；不要把矩阵化简后的新列直接当成原向量。
      </>
    ),
  },
  {
    id: 'ch3-practice-l4-3',
    type: 'multiNumeric',
    layer: 'L4',
    tag: '施密特正交化计算',
    prompt: (
      <>
        对 <M>{String.raw`\alpha_1=(1,2,0),\ \alpha_2=(0,1,1),\ \alpha_3=(1,1,1)`}</M> 作施密特正交化：取{' '}
        <M>{String.raw`\beta_1=\alpha_1`}</M>，并按{' '}
        <M>{String.raw`\beta_k=\alpha_k-\sum_{i<k}\dfrac{\alpha_k\cdot\beta_i}{\beta_i\cdot\beta_i}\beta_i`}</M> 计算。则{' '}
        <M>{String.raw`\beta_2`}</M> 的三个分量依次为（　），<M>{String.raw`\beta_3`}</M> 的第三个分量为（　）。
      </>
    ),
    blanks: [
      { answer: -0.4, prefix: <M>{String.raw`\beta_2`}</M>, placeholder: '第一分量' },
      { answer: 0.2, prefix: null, placeholder: '第二分量' },
      { answer: 1, prefix: null, placeholder: '第三分量' },
      { answer: 1 / 3, prefix: <M>{String.raw`\beta_3`}</M>, placeholder: '第三分量' },
    ],
    explanation: (
      <>
        <p>
          <M>{String.raw`\beta_1=(1,2,0)`}</M>，<M>{String.raw`\beta_1\cdot\beta_1=5`}</M>。因为{' '}
          <M>{String.raw`\alpha_2\cdot\beta_1=2`}</M>，所以
        </p>
        <Eq>{String.raw`\beta_2=\alpha_2-\frac25\beta_1=\left(-\frac25,\frac15,1\right).`}</Eq>
        <p>
          再算 <M>{String.raw`\alpha_3\cdot\beta_1=3`}</M>，<M>{String.raw`\alpha_3\cdot\beta_2=\frac45`}</M>，
          <M>{String.raw`\beta_2\cdot\beta_2=\frac65`}</M>，所以
        </p>
        <Eq>{String.raw`\beta_3=\alpha_3-\frac35\beta_1-\frac23\beta_2=\left(\frac23,-\frac13,\frac13\right).`}</Eq>
        <p>
          因此 <M>{String.raw`\beta_2`}</M> 的三个分量为 <M>{String.raw`-\frac25,\frac15,1`}</M>，
          <M>{String.raw`\beta_3`}</M> 的第三个分量为 <M>{String.raw`\frac13`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        <M>{String.raw`\beta_2`}</M> 减去的是 <M>{String.raw`\alpha_2`}</M> 在 <M>{String.raw`\beta_1`}</M> 上的投影，
        不是 <M>{String.raw`\beta_1`}</M> 在 <M>{String.raw`\alpha_2`}</M> 上的投影；<M>{String.raw`\beta_3`}</M> 要同时减去在{' '}
        <M>{String.raw`\beta_1`}</M> 与 <M>{String.raw`\beta_2`}</M> 上的投影。
      </>
    ),
  },
];

const L4_WRITTEN: WrittenQuestion[] = [
  {
    id: 'ch3-practice-l4-written',
    label: '4.',
    title: '含参数向量组的线性相关性与极大无关组',
    points: 10,
    tag: '参数讨论',
    prompt: (
      <>
        <p>
          设向量组 <M>{String.raw`\alpha_1=(1,1,0)^{T},\ \alpha_2=(1,0,1)^{T},\ \alpha_3=(a,1,1)^{T}`}</M>，其中{' '}
          <M>a</M> 为实数。
        </p>
        <p>（1）讨论 <M>a</M> 取何值时 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性相关；何时线性无关。</p>
        <p>（2）当它们线性相关时，求该向量组的秩，写出一个极大无关组，并把其余向量用这个极大无关组线性表示。</p>
      </>
    ),
    answer: (
      <>
        <p>
          （1）当且仅当 <M>a=2</M> 时三个向量线性相关；当 <M>a\ne2</M> 时线性无关。
        </p>
        <p>
          （2）当 <M>a=2</M> 时，秩为 2；<M>{String.raw`\{\alpha_1,\alpha_2\}`}</M> 是一个极大无关组，且{' '}
          <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）</strong>以三个向量为列作矩阵：
        </p>
        <Eq>{String.raw`A=\begin{pmatrix}1&1&a\\1&0&1\\0&1&1\end{pmatrix}.`}</Eq>
        <p>
          计算行列式：
        </p>
        <Eq>{String.raw`|A|=1\cdot\begin{vmatrix}0&1\\1&1\end{vmatrix}-1\cdot\begin{vmatrix}1&1\\0&1\end{vmatrix}+a\cdot\begin{vmatrix}1&0\\0&1\end{vmatrix}=-1-1+a=a-2.`}</Eq>
        <p>
          当 <M>a\ne2</M> 时 <M>{String.raw`|A|\ne0`}</M>，三个向量线性无关；当 <M>a=2</M> 时 <M>{String.raw`|A|=0`}</M>，三个向量线性相关。
        </p>
        <p>
          <strong>（2）</strong>当 <M>a=2</M> 时，<M>{String.raw`\alpha_1,\alpha_2`}</M> 不成比例，线性无关，所以秩至少为 2；
          又 <M>{String.raw`\alpha_3=(2,1,1)=\alpha_1+\alpha_2`}</M>，所以整组可由 <M>{String.raw`\alpha_1,\alpha_2`}</M> 表示。
          因此秩为 2，<M>{String.raw`\{\alpha_1,\alpha_2\}`}</M> 是一个极大无关组，其余向量 <M>{String.raw`\alpha_3`}</M> 满足{' '}
          <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>（系数为 <M>1,1</M>）。
        </p>
        <p>
          也可用行最简形核对：当 <M>a=2</M> 时，<M>A</M> 的行最简形为{' '}
          <M>{String.raw`\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}`}</M>，主元列为第 1、2 列。
        </p>
        <p>
          <strong>评分要点：</strong>正确把向量按列排成矩阵（1 分）；正确算出行列式 <M>a-2</M>（3 分）；得出 <M>a=2</M> 相关、其余无关（1 分）；
          说明 <M>a=2</M> 时秩为 2 并验证 <M>{String.raw`\alpha_1,\alpha_2`}</M> 无关（2 分）；写出极大无关组与表示式（3 分）。
        </p>
      </>
    ),
    pitfall: (
      <>
        只令行列式为 0 就结束，漏掉 <M>a\ne2</M> 时无关的结论；当 <M>a=2</M> 时还要验证 <M>{String.raw`\alpha_1,\alpha_2`}</M>{' '}
        线性无关，否则可能把秩误判为 1。极大无关组不唯一，但所含向量个数都是 2。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ L5 */

const L5_QUESTIONS: Question[] = [
  {
    id: 'ch3-practice-l5-1',
    type: 'expression',
    layer: 'L5',
    tag: '秩的上界',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 中的向量组，且{' '}
        <M>{String.raw`m>n`}</M>。则这 <M>m</M> 个向量必线性相关，它们的秩 <M>r</M> 的最大可能值为（用 <M>n</M> 表示）。
      </>
    ),
    expected: 'n',
    placeholder: '用 n 表示',
    answerText: <M>n</M>,
    explanation: (
      <>
        <p>
          <M>{String.raw`\mathbb{R}^n`}</M> 中的向量组的秩不超过 <M>n</M>；当向量组含有 <M>n</M> 个线性无关的向量时，秩可以等于{' '}
          <M>n</M>。例如在标准基后添一个零向量，整组有 <M>{String.raw`n+1`}</M> 个向量、线性相关，但秩为 <M>n</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        不要看到“<M>{String.raw`m>n`}</M> 必相关”就填 <M>n-1</M>；相关只说明整组不需要全部 <M>m</M> 个向量，秩的最大值仍是 <M>n</M>。
      </>
    ),
  },
  {
    id: 'ch3-practice-l5-2',
    type: 'multiple',
    layer: 'L5',
    tag: '正交、等价与秩',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量，下列关于向量组与正交化的说法中，正确的有（　）。
      </>
    ),
    options: [
      <>两两正交的非零向量组必线性无关。</>,
      <>
        若 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 两两正交且均非零，则它们构成 <M>{String.raw`\mathbb{R}^3`}</M> 的一组正交基。
      </>,
      <>施密特正交化不改变向量组的秩。</>,
      <>
        若向量组 I 可由向量组 II 线性表示，则 <M>{String.raw`r(\mathrm{I})\le r(\mathrm{II})`}</M>。
      </>,
      <>两个等价向量组所含向量的个数必相同。</>,
    ],
    correct: [0, 1, 2, 3],
    explanation: (
      <>
        <p>
          A 正确：若 <M>{String.raw`k_1\alpha_1+\cdots+k_m\alpha_m=0`}</M>，两边与 <M>{String.raw`\alpha_i`}</M> 作内积，
          利用正交性得 <M>{String.raw`k_i\|\alpha_i\|^2=0`}</M>，由 <M>{String.raw`\alpha_i\ne0`}</M> 得 <M>{String.raw`k_i=0`}</M>。
        </p>
        <p>
          B 正确：两两正交且非零的三个向量线性无关，而 <M>{String.raw`\mathbb{R}^3`}</M> 中三个线性无关向量构成一组基。
          C 正确：正交化后得到的向量组与原向量组等价，等价向量组的秩相等。D 正确：这是“表示与秩”的基本结论。
          E 错：等价只要求能相互线性表示，不要求向量个数相同；例如{' '}
          <M>{String.raw`\{(1,0),(0,1)\}`}</M> 与 <M>{String.raw`\{(1,0),(0,1),(1,1)\}`}</M> 都表示{' '}
          <M>{String.raw`\mathbb{R}^2`}</M>，两组等价但个数不同。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“等价”与“向量个数相同”混为一谈；等价保持秩和生成空间，不保持向量个数。正交化只保证得到等价的正交组，不一定自动是单位向量。
      </>
    ),
  },
];

const L5_WRITTEN: WrittenQuestion[] = [
  {
    id: 'ch3-practice-l5-written-1',
    label: '3.',
    title: '线性表示与秩：证明 r(I) ≤ r(II)',
    points: 10,
    tag: '证明',
    prompt: (
      <>
        <p>
          设向量组 <M>{String.raw`\mathrm{I}:\alpha_1,\ldots,\alpha_m`}</M> 可由向量组{' '}
          <M>{String.raw`\mathrm{II}:\beta_1,\ldots,\beta_s`}</M> 线性表示。
        </p>
        <p>
          证明：<M>{String.raw`r(\mathrm{I})\le r(\mathrm{II})`}</M>。
        </p>
      </>
    ),
    answer: (
      <>
        <p>
          结论：<M>{String.raw`r(\mathrm{I})\le r(\mathrm{II})`}</M>。证明见关键步骤。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>证明：</strong>在向量组 II 中取一个极大无关组{' '}
          <M>{String.raw`\beta_{i_1},\ldots,\beta_{i_r}`}</M>，其中 <M>{String.raw`r=r(\mathrm{II})`}</M>。
          由极大无关组的性质，II 的每个向量都可由这 <M>r</M> 个向量线性表示。又 I 可由 II 线性表示，由线性表示的传递性，
          I 的每个向量都可由 <M>{String.raw`\beta_{i_1},\ldots,\beta_{i_r}`}</M> 线性表示。
        </p>
        <p>
          再在 I 中取一个极大无关组 <M>{String.raw`\alpha_{j_1},\ldots,\alpha_{j_t}`}</M>，其中{' '}
          <M>{String.raw`t=r(\mathrm{I})`}</M>。由于 <M>{String.raw`\beta_{i_1},\ldots,\beta_{i_r}`}</M> 线性无关，
          每个 <M>{String.raw`\alpha_{j_q}`}</M> 在它们之下的表示系数是唯一的，记这个系数向量为{' '}
          <M>{String.raw`c_q\in\mathbb{R}^r`}</M>：
        </p>
        <Eq>{String.raw`\alpha_{j_q}=c_{q1}\beta_{i_1}+\cdots+c_{qr}\beta_{i_r},\qquad q=1,\ldots,t.`}</Eq>
        <p>
          若 <M>{String.raw`t>r`}</M>，则 <M>{String.raw`\mathbb{R}^r`}</M> 中的 <M>t</M> 个系数向量{' '}
          <M>{String.raw`c_1,\ldots,c_t`}</M> 必线性相关，存在不全为零的 <M>{String.raw`\lambda_1,\ldots,\lambda_t`}</M> 使
        </p>
        <Eq>{String.raw`\lambda_1c_1+\cdots+\lambda_tc_t=0.`}</Eq>
        <p>
          把各分量代回，得到
        </p>
        <Eq>{String.raw`\lambda_1\alpha_{j_1}+\cdots+\lambda_t\alpha_{j_t}
        =\sum_{l=1}^{r}\left(\sum_{q=1}^{t}\lambda_qc_{ql}\right)\beta_{i_l}=0,`}</Eq>
        <p>
          其中系数 <M>{String.raw`\lambda_q`}</M> 不全为零，这与{' '}
          <M>{String.raw`\alpha_{j_1},\ldots,\alpha_{j_t}`}</M> 线性无关矛盾。因此 <M>{String.raw`t\le r`}</M>，即{' '}
          <M>{String.raw`r(\mathrm{I})\le r(\mathrm{II})`}</M>。
        </p>
        <p>
          <strong>评分要点：</strong>在 II 中取极大无关组并说明它可表示 II（2 分）；说明 I 可由该极大无关组表示（2 分）；
          写出系数向量并正确使用“向量个数超过维数必相关”得到矛盾（4 分）；结论完整（2 分）。
        </p>
      </>
    ),
    pitfall: (
      <>
        不能只说“I 由 II 表示，所以 I 的向量少”；向量个数与秩不是一回事。证明的关键是先把 II 压缩成极大无关组，再考察 I
        的极大无关组在 <M>{String.raw`\mathbb{R}^r`}</M> 中的系数向量。
      </>
    ),
  },
  {
    id: 'ch3-practice-l5-written-2',
    label: '4.',
    title: '施密特正交化：正交性与等价性',
    points: 10,
    tag: '证明',
    prompt: (
      <>
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关。按施密特正交化得到{' '}
          <M>{String.raw`\beta_1,\ldots,\beta_m`}</M>：
        </p>
        <Eq>{String.raw`\beta_1=\alpha_1,\qquad
        \beta_k=\alpha_k-\sum_{i=1}^{k-1}\frac{\alpha_k\cdot\beta_i}{\beta_i\cdot\beta_i}\beta_i\quad(k=2,\ldots,m).`}</Eq>
        <p>证明：</p>
        <p>（1）<M>{String.raw`\beta_1,\ldots,\beta_m`}</M> 两两正交且均非零；</p>
        <p>（2）向量组 <M>{String.raw`\beta_1,\ldots,\beta_m`}</M> 与 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 等价。</p>
      </>
    ),
    answer: (
      <>
        <p>
          （1）<M>{String.raw`\beta_1,\ldots,\beta_m`}</M> 两两正交且均非零；（2）两组可以相互线性表示，因此等价，
          从而生成同一个子空间 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M>。
        </p>
      </>
    ),
    steps: (
      <>
        <p>
          <strong>（1）正交性与非零性。</strong>对 <M>k</M> 用归纳法。当 <M>k=1</M> 时，<M>{String.raw`\beta_1=\alpha_1\ne0`}</M>，
          因为 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关。
        </p>
        <p>
          假设 <M>{String.raw`\beta_1,\ldots,\beta_{k-1}`}</M> 两两正交且均非零。对任意 <M>{String.raw`j<k`}</M>，用{' '}
          <M>{String.raw`\beta_j`}</M> 与 <M>{String.raw`\beta_k`}</M> 作内积：
        </p>
        <Eq>{String.raw`\beta_k\cdot\beta_j
        =\alpha_k\cdot\beta_j-\sum_{i=1}^{k-1}\frac{\alpha_k\cdot\beta_i}{\beta_i\cdot\beta_i}(\beta_i\cdot\beta_j)
        =\alpha_k\cdot\beta_j-\frac{\alpha_k\cdot\beta_j}{\beta_j\cdot\beta_j}(\beta_j\cdot\beta_j)=0,`}</Eq>
        <p>
          因为 <M>i\ne j</M> 时 <M>{String.raw`\beta_i\cdot\beta_j=0`}</M>。所以 <M>{String.raw`\beta_k`}</M> 与前面的向量都正交。
        </p>
        <p>
          再看非零性。若 <M>{String.raw`\beta_k=0`}</M>，由定义
        </p>
        <Eq>{String.raw`\alpha_k=\sum_{i=1}^{k-1}\frac{\alpha_k\cdot\beta_i}{\beta_i\cdot\beta_i}\beta_i,`}</Eq>
        <p>
          即 <M>{String.raw`\alpha_k`}</M> 可由 <M>{String.raw`\beta_1,\ldots,\beta_{k-1}`}</M> 线性表示。而每个{' '}
          <M>{String.raw`\beta_i`}</M> 都是 <M>{String.raw`\alpha_1,\ldots,\alpha_i`}</M> 的线性组合，从而{' '}
          <M>{String.raw`\alpha_k`}</M> 可由 <M>{String.raw`\alpha_1,\ldots,\alpha_{k-1}`}</M> 线性表示，
          这与 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关矛盾。因此 <M>{String.raw`\beta_k\ne0`}</M>。
        </p>
        <p>
          <strong>（2）等价性。</strong>由公式，每个 <M>{String.raw`\beta_k`}</M> 都是 <M>{String.raw`\alpha_1,\ldots,\alpha_k`}</M>{' '}
          的线性组合，所以 <M>{String.raw`\beta_1,\ldots,\beta_m`}</M> 可由 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性表示。
          反过来，由{' '}
        </p>
        <Eq>{String.raw`\alpha_k=\beta_k+\sum_{i=1}^{k-1}\frac{\alpha_k\cdot\beta_i}{\beta_i\cdot\beta_i}\beta_i`}</Eq>
        <p>
          可知每个 <M>{String.raw`\alpha_k`}</M> 都可由 <M>{String.raw`\beta_1,\ldots,\beta_m`}</M> 线性表示。
          因此两组等价，且张成同一个子空间。
        </p>
        <p>
          <strong>评分要点：</strong>归纳假设与正交性的计算（3 分）；非零性用 <M>{String.raw`\alpha`}</M> 组线性无关推出矛盾（3 分）；
          双向表示证明等价（3 分）；结论与记号完整（1 分）。
        </p>
      </>
    ),
    pitfall: (
      <>
        公式分母是 <M>{String.raw`\beta_i\cdot\beta_i`}</M>，不是 <M>{String.raw`\alpha_i\cdot\alpha_i`}</M>；用归纳法时一定要先假设前面的{' '}
        <M>{String.raw`\beta_i`}</M> 两两正交，否则交叉项消不掉。证明 <M>{String.raw`\beta_k\ne0`}</M> 时必须使用{' '}
        <M>{String.raw`\alpha`}</M> 组的线性无关性。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ Layers */

export const PRACTICE_LAYERS: PracticeLayer[] = [
  {
    code: 'L1',
    title: '概念识别',
    strategy:
      '先把“相关/无关、线性表示、等价、基与维数”这些词的含义说清楚，不急着算。判断时回到定义，特别注意“整体与部分”“极大无关组不唯一”等边界。',
    meta: '4 题 · 单选 / 多选 / 判断',
    questions: L1_QUESTIONS,
    written: [],
  },
  {
    code: 'L2',
    title: '基础计算',
    strategy:
      '把向量运算、秩、坐标、投影变成手上功夫。算完用“回代”检查：组合系数乘回原向量、坐标乘回基向量、投影向量与原向量作差验证。',
    meta: '4 题 · 矩阵 / 数值 / 多空',
    questions: L2_QUESTIONS,
    written: [],
  },
  {
    code: 'L3',
    title: '性质运用',
    strategy:
      '题目开始给参数、给关系，而不只是给数。先认出“表示 ⇒ 秩的不等式”“含参数看行列式与秩”“正交化顺序”这些结构，再计算。',
    meta: '4 题 · 单选 / 多空 / 表达式 / 排序',
    questions: L3_QUESTIONS,
    written: [],
  },
  {
    code: 'L4',
    title: '综合计算',
    strategy:
      '把“向量组 → 矩阵 → 秩/主元列 → 极大无关组 → 线性表示”串成一条线，并把正交化计算做完整。每一步都写清依据，尤其是主元列要回到原向量组。',
    meta: '3 题自动判分 + 1 道书面题',
    questions: L4_QUESTIONS,
    written: L4_WRITTEN,
  },
  {
    code: 'L5',
    title: '规律探索与证明',
    strategy:
      '面对含 n 的上界、秩的不等式与施密特正交化的一般结论，要用定义与归纳法写完整证明；不要用具体数字的特例代替一般证明。',
    meta: '2 题自动判分 + 2 道书面题',
    questions: L5_QUESTIONS,
    written: L5_WRITTEN,
  },
];
