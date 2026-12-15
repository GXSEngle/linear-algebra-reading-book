import { DependenceFigure } from '@/components/figures/ch3-s2a-dependence';
import { SpanFigure } from '@/components/figures/ch3-s2a-span';
import { VectorCombinationLab } from '@/components/interactive/VectorCombinationLab';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
  BigQuestion,
  Connection,
  Definition,
  ExamNote,
  Example,
  Figure,
  Insight,
  KeyTakeaway,
  Pitfall,
  Theorem,
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';

/* ------------------------------------------------------------------ */
/*  In-section quiz (§3.2.1–§3.2.2)                                     */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch3-s2a-q1',
    type: 'single',
    layer: 'L1',
    tag: '概念辨析',
    prompt: <>关于线性表示与向量组等价，下列说法中正确的是（　）。</>,
    options: [
      <>若 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 线性表示，则表示系数一定唯一。</>,
      <>两个向量组等价，当且仅当它们含有完全相同的向量。</>,
      <>零向量可由任意一个向量组线性表示（所有系数取 0 即可）。</>,
      <>两个向量组等价，则它们所含向量的个数一定相同。</>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          C 对：取 <M>{String.raw`k_1=\cdots=k_m=0`}</M>，便有{' '}
          <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol{0}`}</M>。
        </p>
        <p>
          A 错：表示系数不一定唯一。例如{' '}
          <M>{String.raw`\boldsymbol{\alpha}_1=(1,1)^{\mathrm{T}}`}</M>，
          <M>{String.raw`\boldsymbol{\alpha}_2=(2,2)^{\mathrm{T}}`}</M>，
          <M>{String.raw`\boldsymbol{\beta}=(3,3)^{\mathrm{T}}`}</M>，则{' '}
          <M>{String.raw`\boldsymbol{\beta}=3\boldsymbol{\alpha}_1+0\boldsymbol{\alpha}_2
          =1\boldsymbol{\alpha}_1+1\boldsymbol{\alpha}_2`}</M>，至少有两组系数。
        </p>
        <p>
          B 错：等价是“互相能线性表示”，不是“含有完全相同的向量”。例如取{' '}
          <M>{String.raw`\boldsymbol{\alpha}=(1,1)^{\mathrm{T}}`}</M>，向量组{' '}
          <M>{String.raw`A=\{\boldsymbol{\alpha}\}`}</M> 与{' '}
          <M>{String.raw`B=\{\boldsymbol{\alpha},2\boldsymbol{\alpha}\}`}</M>{' '}
          等价（<M>{String.raw`2\boldsymbol{\alpha}`}</M> 可由 <M>A</M> 表示，
          <M>{String.raw`\boldsymbol{\alpha}`}</M> 可由 <M>B</M> 取系数 1、0 表示），但两组的向量并不完全相同。
        </p>
        <p>
          D 错：上例中 <M>A</M> 有 1 个向量，<M>B</M> 有 2 个向量，二者仍然等价；
          等价的向量组所含向量个数不必相同。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“等价”当作“相等”，或把“能表示”当作“表示唯一”；零向量永远可以用全零系数凑出。
      </>
    ),
  },
  {
    id: 'ch3-s2a-q2',
    type: 'multiNumeric',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        设 <M>{String.raw`\boldsymbol{\alpha}_1=(1,3)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{\alpha}_2=(2,1)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{\beta}=(5,5)^{\mathrm{T}}`}</M>。若{' '}
        <M>{String.raw`\boldsymbol{\beta}=x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2`}</M>，则{' '}
        <M>x=</M> ______，<M>y=</M> ______。
      </>
    ),
    blanks: [
      { prefix: 'x =', answer: 1 },
      { prefix: 'y =', answer: 2 },
    ],
    answerNote: <>表示系数为 x=1，y=2</>,
    explanation: (
      <>
        <p>
          按分量列方程：
          <M>{String.raw`x+2y=5`}</M>，<M>{String.raw`3x+y=5`}</M>。
        </p>
        <p>
          由第一式 <M>{String.raw`x=5-2y`}</M>，代入第二式：{' '}
          <M>{String.raw`3(5-2y)+y=5\Rightarrow 15-5y=5\Rightarrow y=2`}</M>，再由第一式{' '}
          <M>{String.raw`x=1`}</M>。
        </p>
        <p>
          检验：<M>{String.raw`\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2
          =(1,3)^{\mathrm{T}}+(4,2)^{\mathrm{T}}=(5,5)^{\mathrm{T}}=\boldsymbol{\beta}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把系数 <M>x,y</M> 与向量的分量混在一起写；解出后忘记代回检验。
      </>
    ),
  },
  {
    id: 'ch3-s2a-q3',
    type: 'multiple',
    layer: 'L3',
    tag: '高频',
    prompt: <>下列向量组中，线性相关的有（多选）：</>,
    options: [
      (
        <>
          <M>{String.raw`(2,5)^{\mathrm{T}}`}</M>，<M>{String.raw`(6,15)^{\mathrm{T}}`}</M>
        </>
      ),
      (
        <>
          <M>{String.raw`(1,0)^{\mathrm{T}}`}</M>，<M>{String.raw`(0,1)^{\mathrm{T}}`}</M>
        </>
      ),
      (
        <>
          <M>{String.raw`(1,4,2)^{\mathrm{T}}`}</M>，<M>{String.raw`(2,8,4)^{\mathrm{T}}`}</M>，{' '}
          <M>{String.raw`(3,12,6)^{\mathrm{T}}`}</M>
        </>
      ),
      (
        <>
          <M>{String.raw`(2,0,0)^{\mathrm{T}}`}</M>，<M>{String.raw`(1,2,0)^{\mathrm{T}}`}</M>，{' '}
          <M>{String.raw`(1,1,2)^{\mathrm{T}}`}</M>
        </>
      ),
    ],
    correct: [0, 2],
    explanation: (
      <>
        <p>
          A 相关：<M>{String.raw`(6,15)^{\mathrm{T}}=3(2,5)^{\mathrm{T}}`}</M>，存在非零系数{' '}
          <M>{String.raw`3,-1`}</M> 使组合为零。
        </p>
        <p>
          C 相关：三个向量都是 <M>{String.raw`(1,4,2)^{\mathrm{T}}`}</M> 的倍数，
          例如 <M>{String.raw`2(1,4,2)^{\mathrm{T}}-(2,8,4)^{\mathrm{T}}=\boldsymbol{0}`}</M> 已经是一个非零关系
          （<M>{String.raw`(3,12,6)^{\mathrm{T}}`}</M> 也是倍数，但判断相关只需找到一个非零关系）。
        </p>
        <p>
          B 无关：二者不是数倍关系，即不成比例。
        </p>
        <p>
          D 无关：设{' '}
          <M>{String.raw`x(2,0,0)^{\mathrm{T}}+y(1,2,0)^{\mathrm{T}}+z(1,1,2)^{\mathrm{T}}=\boldsymbol{0}`}</M>。
          看三个分量得 <M>{String.raw`2x+y+z=0`}</M>、<M>{String.raw`2y+z=0`}</M>、
          <M>{String.raw`2z=0`}</M>；由 <M>{String.raw`2z=0`}</M> 得 <M>{String.raw`z=0`}</M>，
          再由 <M>{String.raw`2y+z=0`}</M> 得 <M>{String.raw`y=0`}</M>，
          最后由 <M>{String.raw`2x+y+z=0`}</M> 得 <M>{String.raw`x=0`}</M>。只有零系数，故无关。
        </p>
      </>
    ),
    pitfall: (
      <>
        看到 <M>3</M> 个向量就以为一定相关：D 是 3 个 3 维向量，恰好线性无关；含倍数向量的组则一定相关。
      </>
    ),
  },
  {
    id: 'ch3-s2a-q4',
    type: 'boolean',
    layer: 'L3',
    tag: '概念辨析',
    prompt: (
      <>
        判断：若向量组 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3`}</M>{' '}
        线性相关，则其中任意两个向量都线性相关。
      </>
    ),
    answer: false,
    trueLabel: '正确',
    falseLabel: '错误',
    explanation: (
      <>
        <p>错误。取</p>
        <Eq>{String.raw`\boldsymbol{\alpha}_1=(1,0)^{\mathrm{T}},\quad
\boldsymbol{\alpha}_2=(0,1)^{\mathrm{T}},\quad
\boldsymbol{\alpha}_3=(1,1)^{\mathrm{T}}.`}</Eq>
        <p>
          因为 <M>{String.raw`\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M>，
          有非零关系 <M>{String.raw`\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3=\boldsymbol{0}`}</M>，
          所以三个向量线性相关。但 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M>{' '}
          不共线（不成比例），二者线性无关。
        </p>
        <p>
          正确的方向是：<strong>部分相关 ⇒ 整体相关</strong>；反过来“整体相关 ⇒ 部分相关”不成立。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“整体相关”误当成“每个部分都相关”；相关只保证至少有冗余的向量，不保证每一对都冗余。
      </>
    ),
  },
  {
    id: 'ch3-s2a-q5',
    type: 'numeric',
    layer: 'L3',
    tag: '参数',
    prompt: (
      <>
        设 <M>{String.raw`\boldsymbol{\alpha}_1=(2,3)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{\alpha}_2=(a,6)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{\beta}=(1,4)^{\mathrm{T}}`}</M>。若{' '}
        <M>{String.raw`\boldsymbol{\beta}`}</M> 不能由{' '}
        <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 线性表示，则{' '}
        <M>a=</M> ______。
      </>
    ),
    answer: 4,
    answerText: <>4</>,
    explanation: (
      <>
        <p>
          若 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 不共线，它们就能表示{' '}
          <M>{String.raw`\mathbb{R}^2`}</M> 中任意向量，特别是 <M>{String.raw`\boldsymbol{\beta}`}</M>。
          所以“不能表示”只可能发生在两向量共线时：<M>{String.raw`\boldsymbol{\alpha}_2`}</M>{' '}
          是 <M>{String.raw`\boldsymbol{\alpha}_1`}</M> 的倍数。
        </p>
        <p>
          令 <M>{String.raw`(a,6)^{\mathrm{T}}=t(2,3)^{\mathrm{T}}`}</M>，比较分量得{' '}
          <M>{String.raw`6=3t\Rightarrow t=2`}</M>，于是 <M>{String.raw`a=2t=4`}</M>。
        </p>
        <p>
          验证：当 <M>{String.raw`a=4`}</M> 时，<M>{String.raw`\boldsymbol{\alpha}_2=2\boldsymbol{\alpha}_1`}</M>，
          它们只能表示 <M>{String.raw`(2,3)^{\mathrm{T}}`}</M> 的数倍，即直线{' '}
          <M>{String.raw`\{(2t,3t)^{\mathrm{T}}\}`}</M>；而 <M>{String.raw`(1,4)^{\mathrm{T}}`}</M>{' '}
          不在该直线上（<M>{String.raw`2\cdot 4-3\cdot 1=5\ne 0`}</M>），故不能表示。所以{' '}
          <M>a=4</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        没有先判断“什么时候不能表示”；当 <M>{String.raw`a\ne4`}</M> 时两个向量不共线，方程组总有唯一解。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  §3.2.1–§3.2.2 线性表示、向量组等价、线性相关                          */
/* ------------------------------------------------------------------ */

export function Section2A() {
  return (
    <>
      <BigQuestion>
        给你两个向量 <M>{String.raw`\boldsymbol{v}_1,\boldsymbol{v}_2`}</M>，再给一个目标向量{' '}
        <M>{String.raw`\boldsymbol{t}`}</M>：用 <M>{String.raw`\boldsymbol{v}_1,\boldsymbol{v}_2`}</M>{' '}
        各乘一个数再相加，能凑出 <M>{String.raw`\boldsymbol{t}`}</M> 吗？如果 <M>{String.raw`\boldsymbol{v}_1,\boldsymbol{v}_2`}</M>{' '}
        像“两根方向几乎相同的箭”，能凑出的范围有多大？换一组向量，什么时候两组能互相替代？
      </BigQuestion>

      <p className="lead">
        上一节学会了两种动作：把两个向量相加，以及用一个数去乘向量。现在把它们<strong>组合</strong>起来使用：
        先各自数乘，再相加，看看能“凑出”什么。这个“凑”的过程叫<strong>线性表示</strong>。
        如果两个向量组能互相凑出对方的每一个向量，就说它们<strong>等价</strong>。再往下问：
        一组向量里有没有“多余”的？这会把我们带到<strong>线性相关</strong>与<strong>线性无关</strong>——
        第三章最核心的概念。
      </p>
      <p>
        这一节暂时不引入新的计算工具，只把“线性组合、线性表示、等价、相关/无关”这些概念用定义与几何讲透。
        下一小节 §3.2.3 会把它们变成一个可以机械执行的算法；到时候你会发现，这里的每个定义都是那个算法的“说明书”。
      </p>

      <h3>一、向量的线性表示与向量组等价</h3>

      <h4>1. 线性组合：把加法与数乘接起来</h4>
      <p>
        上一节中 <M>{String.raw`3\boldsymbol{\alpha}`}</M> 是“把一个向量数乘”，{' '}
        <M>{String.raw`\boldsymbol{\alpha}+\boldsymbol{\beta}`}</M> 是“把两个向量相加”。如果两件事一起做呢？
        比如 <M>{String.raw`3\boldsymbol{\alpha}-\boldsymbol{\beta}`}</M>；再一般些，取若干个向量、每个配一个实数系数，
        全部数乘后相加。下面看一个小例子。
      </p>
      <p>
        在 <M>{String.raw`\mathbb{R}^2`}</M> 中取{' '}
        <M>{String.raw`\boldsymbol{v}_1=(1,2)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{v}_2=(2,-1)^{\mathrm{T}}`}</M>。那么
      </p>
      <Eq>{String.raw`3\boldsymbol{v}_1-\boldsymbol{v}_2
=(3,6)^{\mathrm{T}}-(2,-1)^{\mathrm{T}}=(1,7)^{\mathrm{T}}.`}</Eq>
      <p>
        这里 <M>{String.raw`(1,7)^{\mathrm{T}}`}</M> 是“3 倍的 <M>{String.raw`\boldsymbol{v}_1`}</M> 加上{' '}
        <M>{String.raw`-1`}</M> 倍的 <M>{String.raw`\boldsymbol{v}_2`}</M>”得到的结果。
        如果把系数取成任意实数，这样的结果会有多少？它们组成什么形状？这就是下面要定义的对象。
      </p>

      <Definition label="定义 3.2.1" title="线性组合">
        <p>
          设 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\ldots,\boldsymbol{\alpha}_m`}</M>{' '}
          是 <M>{String.raw`\mathbb{R}^n`}</M> 中的向量组，<M>{String.raw`k_1,k_2,\ldots,k_m`}</M> 是实数。称
        </p>
        <Eq>{String.raw`\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_m\boldsymbol{\alpha}_m`}</Eq>
        <p>
          为向量组 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 的一个{' '}
          <strong>线性组合</strong>，<M>{String.raw`k_1,\ldots,k_m`}</M> 称为这个线性组合的<strong>系数</strong>。
        </p>
      </Definition>

      <p>
        读这个定义时注意四点：
      </p>
      <ul>
        <li>
          <strong>系数可以是任意实数</strong>，包括 0 和负数。上面的 <M>{String.raw`3\boldsymbol{v}_1-\boldsymbol{v}_2`}</M>{' '}
          中系数是 <M>{String.raw`3`}</M> 与 <M>{String.raw`-1`}</M>；把某个系数取 0，就相当于那一项没有出现。
        </li>
        <li>
          <strong>结果仍与原向量同维。</strong>线性组合的全部工作就是上一节的加法与数乘，所以结果还在同一个{' '}
          <M>{String.raw`\mathbb{R}^n`}</M> 中。
        </li>
        <li>
          <strong>零向量总是线性组合</strong>：所有系数取 0 即可。此外，每个{' '}
          <M>{String.raw`\boldsymbol{\alpha}_i`}</M> 本身也是线性组合（它自己的系数取 1，其余取 0）。
        </li>
        <li>
          <strong>“线性”二字的来源：</strong>这里只用到了加法与数乘这两种运算，没有平方、乘积或别的变换。
          以后章节中的“线性”判断，核心都是“是否保持了加法与数乘”。
        </li>
      </ul>
      <p>
        把所有可能的系数 <M>{String.raw`k_1,\ldots,k_m`}</M> 都取遍，得到的线性组合的全体，称为这组向量的
        <strong>张成集合</strong>（也常说这组向量“张成”了这些向量；§3.4 会把它正式写成子空间{' '}
        <M>{String.raw`L(\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m)`}</M>）。下一段我们就来看，
        它在二维里到底是什么形状。
      </p>

      <h4>2. 线性表示：给定目标去找系数</h4>
      <p>
        把上面的式子反过来读：如果目标 <M>{String.raw`\boldsymbol{\beta}`}</M> 恰好能写成{' '}
        <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 的某个线性组合，我们就说{' '}
        <M>{String.raw`\boldsymbol{\beta}`}</M> 能被这组向量<strong>线性表示</strong>。
        “判断能不能表示”和“求出表示系数”，是本节最常见的两类题。
      </p>

      <Definition label="定义 3.2.2" title="线性表示">
        <p>
          设 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 与{' '}
          <M>{String.raw`\boldsymbol{\beta}`}</M> 都是 <M>{String.raw`\mathbb{R}^n`}</M> 中的向量。
          若存在实数 <M>{String.raw`k_1,\ldots,k_m`}</M>，使
        </p>
        <Eq>{String.raw`\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m,`}</Eq>
        <p>
          则称 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由向量组{' '}
          <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M>{' '}
          <strong>线性表示</strong>（或“是这组向量的一个线性组合”），<M>{String.raw`k_1,\ldots,k_m`}</M>{' '}
          称为<strong>表示系数</strong>。若不存在这样的系数，就称 <M>{String.raw`\boldsymbol{\beta}`}</M>{' '}
          不能由这组向量线性表示。
        </p>
      </Definition>

      <p>
        把 <M>{String.raw`\boldsymbol{\alpha}_j`}</M> 的分量记作 <M>{String.raw`a_{1j},\ldots,a_{nj}`}</M>，
        把 <M>{String.raw`\boldsymbol{\beta}`}</M> 的分量记作 <M>{String.raw`b_1,\ldots,b_n`}</M>，
        逐分量写开，就是关于 <M>{String.raw`k_1,\ldots,k_m`}</M> 的线性方程组：
      </p>
      <Eq>{String.raw`\begin{cases}
a_{11}k_1+a_{12}k_2+\cdots+a_{1m}k_m=b_1,\\
a_{21}k_1+a_{22}k_2+\cdots+a_{2m}k_m=b_2,\\
\quad\vdots\\
a_{n1}k_1+a_{n2}k_2+\cdots+a_{nm}k_m=b_n.
\end{cases}`}</Eq>
      <p>
        它也可以写成矩阵形式
      </p>
      <Eq>{String.raw`\begin{pmatrix}
\boldsymbol{\alpha}_1&\boldsymbol{\alpha}_2&\cdots&\boldsymbol{\alpha}_m
\end{pmatrix}
\begin{pmatrix}k_1\\k_2\\\vdots\\k_m\end{pmatrix}
=\boldsymbol{\beta},`}</Eq>
      <p>
        其中左边矩阵的<strong>每一列就是一个向量</strong>。所以：
        <strong>判断线性表示，就是判断以这些向量为列的方程组是否有解；求表示系数，就是解这个方程组。</strong>{' '}
        第二章学过的初等行变换在这里已经可以用了；下一小节 §3.2.3 会给出更快的判定准则，
        并把“有解/无解/解是否唯一”统一成秩的语言。这里先不用秩，按定义设系数、列方程、解方程。
      </p>
      <p>
        注意“能表示”是一个<strong>存在性</strong>的问题，并不等于“表示系数唯一”。如果方程组的解有无穷多组，
        同一个目标就有多组表示系数。例 3.6 会看到具体情形；等到 §3.2.2 引入线性无关，我们会得到唯一性的准确条件。
      </p>

      <p>
        <strong>几何直观。</strong>先把所有向量平移到以原点为起点来看。
        在 <M>{String.raw`\mathbb{R}^2`}</M> 中，若两个向量 <M>{String.raw`\boldsymbol{v}_1,\boldsymbol{v}_2`}</M>{' '}
        不共线，它们的方向“互相独立”，以不同倍数相加可以到达平面上的任意点——它们张成整个平面（图 3.3 左）。
        若它们共线，无论怎样数乘、相加，结果始终跑不出那条过原点的直线（图 3.3 右）；目标若不在直线上，就无法表示。
      </p>
      <p>
        在 <M>{String.raw`\mathbb{R}^3`}</M> 中，三个向量若都在同一个过原点的平面内，它们只能合成出这个平面上的向量；
        若三个向量不共面，就能合成出整个 <M>{String.raw`\mathbb{R}^3`}</M>。这就是“张成”的几何含义：
        不是“把向量放在一起”，而是“用它们的线性组合能到达多大的范围”。
      </p>

      <Figure
        label="图 3.3"
        caption={
          <>
            线性组合与张成（二维）。左：<M>{String.raw`\boldsymbol{v}_1=(2,1)`}</M>、
            <M>{String.raw`\boldsymbol{v}_2=(-1,2)`}</M> 不共线，浅色斜格是整数组合{' '}
            <M>{String.raw`m\boldsymbol{v}_1+n\boldsymbol{v}_2`}</M> 的网格；系数取遍实数时它们铺满整个平面，
            目标 <M>{String.raw`\boldsymbol{t}=(1,3)=\boldsymbol{v}_1+\boldsymbol{v}_2`}</M> 当然可以表示。
            右：<M>{String.raw`\boldsymbol{v}_1=(2,1)`}</M>、<M>{String.raw`\boldsymbol{v}_2=(4,2)=2\boldsymbol{v}_1`}</M>{' '}
            共线，只张成过原点的一条直线；<M>{String.raw`\boldsymbol{t}=(-1,2)`}</M> 不在直线上，不能表示。
            共线时若目标落在直线上，表示系数也可能不唯一（<M>{String.raw`\boldsymbol{v}_2=2\boldsymbol{v}_1`}</M>{' '}
            可把一部分系数从 <M>{String.raw`\boldsymbol{v}_1`}</M> 挪到 <M>{String.raw`\boldsymbol{v}_1`}</M> 对应的直线方向上）。
          </>
        }
      >
        <div
          className="figure-scroll"
          tabIndex={0}
          role="group"
          aria-label="图 3.3 两个向量的张成与目标向量的线性表示（窄屏可左右滑动）"
        >
          <SpanFigure />
        </div>
      </Figure>

      <p>
        把图 3.3 右图再看一遍：<M>{String.raw`\boldsymbol{v}_2=2\boldsymbol{v}_1`}</M> 时，
        <M>{String.raw`k_1\boldsymbol{v}_1+k_2\boldsymbol{v}_2=(k_1+2k_2)\boldsymbol{v}_1`}</M>。
        一个在直线上的目标，例如 <M>{String.raw`2\boldsymbol{v}_1`}</M>，既可以是{' '}
        <M>{String.raw`2\boldsymbol{v}_1+0\boldsymbol{v}_2`}</M>，也可以是{' '}
        <M>{String.raw`0\boldsymbol{v}_1+1\boldsymbol{v}_2`}</M>。多出来的向量让同一个目标有了多种“配方”。
        这种“多余”正是下一部分线性相关的来源。
      </p>
      <p>
        现在去实验里亲手调一调：实验 3.1 可以改变两个向量与它们的系数，并显示组合点能否到达目标。
        先别急着只看结论，试着回答：把两个向量调到共线时，哪些目标还能被表示？目标点与组合点重合时，
        系数是不是唯一的？
      </p>

      <VectorCombinationLab />

      <h4>3. 向量组等价：互相能替代</h4>
      <p>
        如果向量组 <M>A</M> 中的每个向量都能由向量组 <M>B</M> 线性表示，那么 <M>A</M> 能合成的所有向量，
        <M>B</M> 也都能合成；再加上反方向，就得到“两组向量可以互相替代”的想法。下面把它写成严格定义。
      </p>

      <Definition label="定义 3.2.3" title="向量组等价">
        <p>
          设两个向量组
        </p>
        <Eq>{String.raw`A:\ \boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\ldots,\boldsymbol{\alpha}_m
\qquad\text{与}\qquad
B:\ \boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\ldots,\boldsymbol{\beta}_p`}</Eq>
        <p>
          都在同一个 <M>{String.raw`\mathbb{R}^n`}</M> 中。若 <M>A</M> 能由 <M>B</M> 线性表示
          （即每个 <M>{String.raw`\boldsymbol{\alpha}_i`}</M> 都可由{' '}
          <M>{String.raw`\boldsymbol{\beta}_1,\ldots,\boldsymbol{\beta}_p`}</M> 线性表示），
          并且 <M>B</M> 也能由 <M>A</M> 线性表示，则称向量组 <M>A</M> 与 <M>B</M>{' '}
          <strong>等价</strong>，记作 <M>{String.raw`A\simeq B`}</M>。
        </p>
      </Definition>

      <p>
        定义中的两个方向缺一不可：只证明“<M>B</M> 能由 <M>A</M> 表示”还不能说等价。
        等价的直观含义是两组向量可以互相“替班”：用 <M>A</M> 能凑出的目标，用 <M>B</M> 也能凑出，反过来也一样。
        两个维数不同的向量组（例如一组在 <M>{String.raw`\mathbb{R}^2`}</M>，另一组在{' '}
        <M>{String.raw`\mathbb{R}^3`}</M>）连“表示”都谈不上，自然不谈等价。
      </p>
      <p>
        例如在 <M>{String.raw`\mathbb{R}^2`}</M> 中，向量组{' '}
        <M>{String.raw`A=\{(1,0)^{\mathrm{T}},(0,1)^{\mathrm{T}}\}`}</M> 与{' '}
        <M>{String.raw`B=\{(1,0)^{\mathrm{T}},(1,1)^{\mathrm{T}}\}`}</M> 等价，但两组的向量并不相同：
        因为 <M>{String.raw`(1,1)^{\mathrm{T}}=(1,0)^{\mathrm{T}}+(0,1)^{\mathrm{T}}`}</M>，
        所以 <M>B</M> 可由 <M>A</M> 表示；反过来{' '}
        <M>{String.raw`(0,1)^{\mathrm{T}}=(1,1)^{\mathrm{T}}-(1,0)^{\mathrm{T}}`}</M>，
        所以 <M>A</M> 可由 <M>B</M> 表示。这说明“等价”不是“相等”。
      </p>

      <Theorem label="定理 3.2.1" title="线性表示的传递性">
        <p>
          若向量 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由向量组{' '}
          <M>{String.raw`A:\ \boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 线性表示，而{' '}
          <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 又都可由向量组{' '}
          <M>{String.raw`C:\ \boldsymbol{\gamma}_1,\ldots,\boldsymbol{\gamma}_p`}</M> 线性表示，
          则 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由 <M>C</M> 线性表示。
        </p>
        <p>
          <strong>证明：</strong>由假设，存在实数 <M>{String.raw`k_1,\ldots,k_m`}</M>，使
        </p>
        <Eq>{String.raw`\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m,`}</Eq>
        <p>
          且对每个 <M>i</M>，存在实数 <M>{String.raw`l_{i1},\ldots,l_{ip}`}</M>，使
        </p>
        <Eq>{String.raw`\boldsymbol{\alpha}_i=l_{i1}\boldsymbol{\gamma}_1+\cdots+l_{ip}\boldsymbol{\gamma}_p.`}</Eq>
        <p>把它们代入 <M>{String.raw`\boldsymbol{\beta}`}</M> 的表达式，并利用加法交换律、结合律与数乘的分配律：</p>
        <Eq>{String.raw`\begin{aligned}
\boldsymbol{\beta}
&=\sum_{i=1}^{m}k_i\left(\sum_{j=1}^{p}l_{ij}\boldsymbol{\gamma}_j\right)\\
&=\sum_{j=1}^{p}\left(\sum_{i=1}^{m}k_i l_{ij}\right)\boldsymbol{\gamma}_j.
\end{aligned}`}</Eq>
        <p>
          令 <M>{String.raw`c_j=\sum_{i=1}^{m}k_i l_{ij}`}</M>，则 <M>{String.raw`c_j`}</M> 是实数，且{' '}
          <M>{String.raw`\boldsymbol{\beta}=c_1\boldsymbol{\gamma}_1+\cdots+c_p\boldsymbol{\gamma}_p`}</M>，
          所以 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由 <M>C</M> 线性表示。∎
        </p>
      </Theorem>

      <p>
        这个定理说的是一件很自然的事：“先由 <M>A</M> 表示、<M>A</M> 再由 <M>C</M> 表示，可以合成一次直接的表示。”
        它也说明为什么“等价”能够传递：如果 <M>A</M> 与 <M>B</M> 等价、<M>B</M> 与 <M>C</M> 等价，
        那么用 <M>B</M> 做中间站，就能把 <M>A</M> 的每个向量改写成 <M>C</M> 的组合，反过来也一样。
      </p>

      <Theorem label="定理 3.2.2" title="向量组等价是等价关系">
        <p>
          在同一 <M>{String.raw`\mathbb{R}^n`}</M> 中，向量组的等价关系具有：
        </p>
        <ol>
          <li>
            <strong>反身性：</strong><M>{String.raw`A\simeq A`}</M>；
          </li>
          <li>
            <strong>对称性：</strong>若 <M>{String.raw`A\simeq B`}</M>，则 <M>{String.raw`B\simeq A`}</M>；
          </li>
          <li>
            <strong>传递性：</strong>若 <M>{String.raw`A\simeq B`}</M> 且 <M>{String.raw`B\simeq C`}</M>，则{' '}
            <M>{String.raw`A\simeq C`}</M>。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>
          （1）<M>A</M> 中每个向量 <M>{String.raw`\boldsymbol{\alpha}_i`}</M> 都可以写成{' '}
          <M>{String.raw`1\cdot\boldsymbol{\alpha}_i+0\cdot\boldsymbol{\alpha}_1+\cdots+0\cdot\boldsymbol{\alpha}_m`}</M>
          （把自己对应的系数取 1，其余取 0），所以 <M>A</M> 可由 <M>A</M> 表示，即{' '}
          <M>{String.raw`A\simeq A`}</M>。
        </p>
        <p>
          （2）这是定义的直接结果：<M>{String.raw`A\simeq B`}</M> 意味着 <M>A</M> 可由 <M>B</M> 表示、
          <M>B</M> 可由 <M>A</M> 表示，交换两个字母即得 <M>{String.raw`B\simeq A`}</M>。
        </p>
        <p>
          （3）设 <M>{String.raw`A\simeq B`}</M>，<M>{String.raw`B\simeq C`}</M>。任取 <M>A</M> 中的一个向量{' '}
          <M>{String.raw`\boldsymbol{\alpha}`}</M>。由于 <M>{String.raw`A\simeq B`}</M>，
          <M>{String.raw`\boldsymbol{\alpha}`}</M> 可由 <M>B</M> 线性表示；又由于 <M>{String.raw`B\simeq C`}</M>，
          <M>B</M> 中的每个向量都可由 <M>C</M> 线性表示。由定理 3.2.1，<M>{String.raw`\boldsymbol{\alpha}`}</M>{' '}
          可由 <M>C</M> 线性表示。这说明 <M>A</M> 可由 <M>C</M> 表示。同理（把 <M>A</M>、<M>C</M> 对调），
          <M>C</M> 可由 <M>A</M> 表示。因此 <M>{String.raw`A\simeq C`}</M>。∎
        </p>
      </Theorem>

      <Pitfall title="等价不是相等，也不是个数相同">
        <ul>
          <li>
            <strong>等价 ≠ 相等。</strong>两组等价的向量组可以含有完全不同的向量（如上面{' '}
            <M>{String.raw`\{(1,0),(0,1)\}`}</M> 与 <M>{String.raw`\{(1,0),(1,1)\}`}</M>）。
          </li>
          <li>
            <strong>等价不要求向量个数相同。</strong>一组若多出“多余”的向量，仍可能与原来那组合成同样的目标。
            判断等价只看“能否互相线性表示”，不能只数个数；但向量个数也不能乱丢，特征由定义决定。
          </li>
          <li>
            <strong>证明等价要证两个方向。</strong>只证 <M>A</M> 可由 <M>B</M> 表示，最多说明一个方向的依赖，
            必须再证 <M>B</M> 可由 <M>A</M> 表示，才能下“等价”的结论。
          </li>
        </ul>
      </Pitfall>

      <ExamNote title="线性表示与等价：步骤分写在哪里">
        <p>
          <strong>1. 判断表示 / 求表示系数。</strong>设系数 <M>{String.raw`x_1,\ldots,x_m`}</M>，
          按分量列出线性方程组（等价于以向量为列、目标为常数列的增广矩阵）。若有解，给出系数并回代检验；
          若有无穷多解，要写清“表示不唯一”；若无解，要指出矛盾方程。这里目前用的是第二章的消元方法，
          §3.2.3 会把它总结成秩的判定。
        </p>
        <p>
          <strong>2. 证明向量组等价。</strong>写出两个方向：先证 <M>B</M> 的每个向量可由 <M>A</M> 表示，
          再证 <M>A</M> 的每个向量可由 <M>B</M> 表示；每一步都给出明显的线性组合并逐分量检验。
          若某个向量不方便直接看出来，再设系数解方程。
        </p>
        <p>
          <strong>3. 含参数。</strong>把参数留在方程里，先解不依赖参数的方程，最后用“有解/无解”的条件确定参数。
          答题时先写“设 <M>{String.raw`\boldsymbol{\beta}=x_1\boldsymbol{\alpha}_1+\cdots+x_m\boldsymbol{\alpha}_m`}</M>”，
          再列方程，是标准步骤分。
        </p>
      </ExamNote>

      <Example
        label="例 3.6"
        title="判断能否线性表示，并注意表示可能不唯一"
        tag="高频"
        problem={
          <>
            <p>
              设 <M>{String.raw`\boldsymbol{\alpha}_1=(1,2)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\alpha}_2=(2,4)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}=(3,6)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\gamma}=(3,0)^{\mathrm{T}}`}</M>。
            </p>
            <p>
              （1）判断 <M>{String.raw`\boldsymbol{\beta}`}</M> 能否由{' '}
              <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M>{' '}
              线性表示；若能，求出两组不同的表示系数；
            </p>
            <p>
              （2）判断 <M>{String.raw`\boldsymbol{\gamma}`}</M> 能否由{' '}
              <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 线性表示。
            </p>
          </>
        }
        idea={
          <>
            设 <M>{String.raw`\boldsymbol{\beta}=x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2`}</M>，
            按分量列方程。注意 <M>{String.raw`\boldsymbol{\alpha}_2=2\boldsymbol{\alpha}_1`}</M>，
            两列成比例，方程组可能有多解。对 <M>{String.raw`\boldsymbol{\gamma}`}</M> 同样列方程，检查是否矛盾。
          </>
        }
        solution={
          <>
            <p>
              （1）设 <M>{String.raw`\boldsymbol{\beta}=x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2`}</M>，
              展开为
            </p>
            <Eq>{String.raw`\begin{cases}
x+2y=3,\\
2x+4y=6.
\end{cases}`}</Eq>
            <p>
              第二个方程正好是第一个方程的 2 倍，所以只要 <M>{String.raw`x+2y=3`}</M> 即可：
              <M>{String.raw`x=3-2y`}</M>，<M>y</M> 任意。例如：
            </p>
            <Eq>{String.raw`y=0,\ x=3:\quad 3\boldsymbol{\alpha}_1+0\boldsymbol{\alpha}_2=(3,6)^{\mathrm{T}};`}</Eq>
            <Eq>{String.raw`y=1,\ x=1:\quad 1\boldsymbol{\alpha}_1+1\boldsymbol{\alpha}_2
=(1,2)^{\mathrm{T}}+(2,4)^{\mathrm{T}}=(3,6)^{\mathrm{T}}.`}</Eq>
            <p>
              所以 <M>{String.raw`\boldsymbol{\beta}`}</M> 能由{' '}
              <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 线性表示，而且表示系数不唯一
              （事实上有无穷多组）。
            </p>
            <p>
              （2）设 <M>{String.raw`\boldsymbol{\gamma}=x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2`}</M>，
              则
            </p>
            <Eq>{String.raw`\begin{cases}
x+2y=3,\\
2x+4y=0.
\end{cases}`}</Eq>
            <p>
              把第一个方程乘 2 得 <M>{String.raw`2x+4y=6`}</M>，与第二式 <M>{String.raw`2x+4y=0`}</M>{' '}
              矛盾，所以方程组无解。<M>{String.raw`\boldsymbol{\gamma}`}</M> 不能由{' '}
              <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 线性表示。
            </p>
            <p>
              几何上看：<M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 共线，
              它们只能张成直线 <M>{String.raw`\{(t,2t)^{\mathrm{T}}\}`}</M>，而{' '}
              <M>{String.raw`\boldsymbol{\gamma}=(3,0)^{\mathrm{T}}`}</M> 不在这条直线上。
            </p>
          </>
        }
        keyPoint={
          <>
            “能表示”只要求方程组有解；要有唯一表示，还需要额外条件（下一小节会讲清）。
            共线的两个向量只能张成一条直线。
          </>
        }
        pitfall={
          <>
            解出 <M>{String.raw`x+2y=3`}</M> 的一组解就误以为“系数唯一”；
            只看到 <M>{String.raw`\boldsymbol{\gamma}`}</M> 和 <M>{String.raw`\boldsymbol{\beta}`}</M>{' '}
            都有 3 就以为能表示；判无解时不比较两个方程是否成比例。
          </>
        }
        method={<>设系数 → 列方程 → 消元：有解则给系数（多解要说明），出现矛盾则不能表示 → 用几何直线图像帮忙检查。</>}
      />

      <Example
        label="例 3.7"
        title="证明两个向量组等价"
        tag="证明"
        problem={
          <>
            <p>
              在 <M>{String.raw`\mathbb{R}^3`}</M> 中，设
            </p>
            <Eq>{String.raw`A:\ \boldsymbol{\alpha}_1=(1,0,3)^{\mathrm{T}},\quad
\boldsymbol{\alpha}_2=(0,1,-2)^{\mathrm{T}},`}</Eq>
            <Eq>{String.raw`B:\ \boldsymbol{\beta}_1=(1,1,1)^{\mathrm{T}},\quad
\boldsymbol{\beta}_2=(1,-1,5)^{\mathrm{T}},\quad
\boldsymbol{\beta}_3=(2,1,4)^{\mathrm{T}}.`}</Eq>
            <p>证明向量组 <M>A</M> 与 <M>B</M> 等价。</p>
          </>
        }
        idea={
          <>
            按定义，需要两个方向：把 <M>B</M> 的每个向量写成 <M>A</M> 的线性组合；
            再把 <M>A</M> 的每个向量写成 <M>B</M> 的线性组合。先观察 <M>B</M> 的三个向量与{' '}
            <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 之间的加减关系。
          </>
        }
        solution={
          <>
            <p>
              <strong>第一步：<M>B</M> 可由 <M>A</M> 表示。</strong>直接计算：
            </p>
            <Eq>{String.raw`\boldsymbol{\beta}_1=(1,1,1)^{\mathrm{T}}
=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,`}</Eq>
            <Eq>{String.raw`\boldsymbol{\beta}_2=(1,-1,5)^{\mathrm{T}}
=\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2,`}</Eq>
            <Eq>{String.raw`\boldsymbol{\beta}_3=(2,1,4)^{\mathrm{T}}
=2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2.`}</Eq>
            <p>
              逐个核对分量：<M>{String.raw`\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2=(1,1,1)^{\mathrm{T}}`}</M>；
              <M>{String.raw`\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2=(1,-1,5)^{\mathrm{T}}`}</M>；
              <M>{String.raw`2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2=(2,1,4)^{\mathrm{T}}`}</M>。
              所以 <M>B</M> 的每个向量都可由 <M>A</M> 线性表示。
            </p>
            <p>
              <strong>第二步：<M>A</M> 可由 <M>B</M> 表示。</strong>把上面前两式相加、相减：
            </p>
            <Eq>{String.raw`\boldsymbol{\beta}_1+\boldsymbol{\beta}_2
=(2,0,6)^{\mathrm{T}}=2\boldsymbol{\alpha}_1,\qquad
\boldsymbol{\beta}_1-\boldsymbol{\beta}_2=(0,2,-4)^{\mathrm{T}}=2\boldsymbol{\alpha}_2.`}</Eq>
            <p>所以</p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1=\tfrac12\boldsymbol{\beta}_1+\tfrac12\boldsymbol{\beta}_2,\qquad
\boldsymbol{\alpha}_2=\tfrac12\boldsymbol{\beta}_1-\tfrac12\boldsymbol{\beta}_2.`}</Eq>
            <p>
              代回检验：<M>{String.raw`\tfrac12(1,1,1)^{\mathrm{T}}+\tfrac12(1,-1,5)^{\mathrm{T}}=(1,0,3)^{\mathrm{T}}`}</M>；
              <M>{String.raw`\tfrac12(1,1,1)^{\mathrm{T}}-\tfrac12(1,-1,5)^{\mathrm{T}}=(0,1,-2)^{\mathrm{T}}`}</M>。
              所以 <M>A</M> 的每个向量都可由 <M>B</M> 线性表示。
            </p>
            <p>
              两个方向都成立，按定义 <M>{String.raw`A\simeq B`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            等价需要<strong>两个方向</strong>的线性表示；可以用“先猜出明显组合、再检验”的办法，
            也可以用解方程的办法找系数。两组的向量个数可以不同。
          </>
        }
        pitfall={
          <>
            只做完第一步“<M>B</M> 可由 <M>A</M> 表示”就下结论；把两组向量混着用；
            以为“等价”必须含有相同的向量或相同个数的向量。
          </>
        }
        method={<>要证 <M>{String.raw`A\simeq B`}</M>：先 <M>B</M> 由 <M>A</M> 表示（或反过来），再证另一方向；每一式都逐分量检查。</>}
      />

      <Example
        label="例 3.8"
        title="含参数的线性表示"
        tag="参数"
        problem={
          <>
            <p>
              设 <M>{String.raw`\boldsymbol{\alpha}_1=(1,2,1)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\alpha}_2=(2,0,-1)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}=(1,a,4)^{\mathrm{T}}`}</M>。问 <M>a</M>{' '}
              取何值时 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由{' '}
              <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 线性表示？并求出表示系数。
            </p>
          </>
        }
        idea={
          <>
            设 <M>{String.raw`\boldsymbol{\beta}=x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2`}</M>，
            写出三个分量方程。先利用不含 <M>a</M> 的第 1、3 个方程求出 <M>x,y</M>，
            再代回第 2 个方程，看 <M>a</M> 必须满足什么条件。
          </>
        }
        solution={
          <>
            <p>
              设 <M>{String.raw`\boldsymbol{\beta}=x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2`}</M>，
              按分量得
            </p>
            <Eq>{String.raw`\begin{cases}
x+2y=1,\\
2x=a,\\
x-y=4.
\end{cases}`}</Eq>
            <p>
              由第 1、3 式（不含参数）解出 <M>x,y</M>：(1) 式减 (3) 式，得{' '}
              <M>{String.raw`3y=1-4=-3`}</M>，所以 <M>{String.raw`y=-1`}</M>；
              代入 <M>{String.raw`x+2y=1`}</M> 得 <M>{String.raw`x=3`}</M>。
            </p>
            <p>
              代回第 2 式得 <M>{String.raw`a=2x=6`}</M>。所以当且仅当 <M>{String.raw`a=6`}</M> 时，
              方程组有解：<M>{String.raw`\boldsymbol{\beta}=3\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2`}</M>。
            </p>
            <p>
              检验：<M>{String.raw`3\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2
              =(3,6,3)^{\mathrm{T}}-(2,0,-1)^{\mathrm{T}}=(1,6,4)^{\mathrm{T}}`}</M>，
              正好是 <M>{String.raw`a=6`}</M> 时的 <M>{String.raw`\boldsymbol{\beta}`}</M>。当{' '}
              <M>{String.raw`a\ne6`}</M> 时，由第 1、3 式求出的 <M>x=3,y=-1`</M> 会使第 2 式左边为{' '}
              <M>{String.raw`6`}</M>，与 <M>{String.raw`a`}</M> 矛盾，所以不能表示。
            </p>
          </>
        }
        keyPoint={
          <>
            “能表示” ⇔ 方程组有解。含参数时，先解不含参数的方程，再代入含参数的方程求参数条件；
            最后分别检验“参数等于该值”与“不等于该值”两种情形。
          </>
        }
        pitfall={
          <>
            只解出 <M>x=3,y=-1</M> 就结束，没有确定 <M>a</M>；或者把第 2 式误写成{' '}
            <M>{String.raw`2y=a`}</M>；得到 <M>{String.raw`a=6`}</M> 后没有说明其他 <M>a</M> 不可行。
          </>
        }
        method={<>设系数 → 列方程 → 解不含参数的方程 → 代入含参数方程得条件 → 检验并分类。</>}
      />

      <h3>二、向量的线性相关与线性无关</h3>
      <p>
        现在换一个角度问同一件事：一组向量<strong>有没有多余的</strong>？
        如果其中某个向量能由其余向量线性表示，它就没有提供新的方向，整个向量组在“合成能力”上不会因此扩大。
        我们要把“有多余”写成一条对所有向量同时适用、并且能处理零向量、单个向量等边界情况的定义。
      </p>

      <h4>1. 从“有没有多余”到严格定义</h4>
      <p>
        先看一个例子。在 <M>{String.raw`\mathbb{R}^2`}</M> 中取{' '}
        <M>{String.raw`\boldsymbol{\alpha}_1=(1,0)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{\alpha}_2=(0,1)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{\alpha}_3=(2,3)^{\mathrm{T}}`}</M>。
        因为 <M>{String.raw`\boldsymbol{\alpha}_3=2\boldsymbol{\alpha}_1+3\boldsymbol{\alpha}_2`}</M>，
        <M>{String.raw`\boldsymbol{\alpha}_3`}</M> 是“多余”的。
      </p>
      <p>
        但除了“某个向量能被其余表示”这种描述，数学家更喜欢用一条对称的条件来定义“有多余”：
        问是否存在一组<strong>不全为零</strong>的系数，使所有向量的线性组合等于零向量？
        前面这个例子中，<M>{String.raw`2\boldsymbol{\alpha}_1+3\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3=\boldsymbol{0}`}</M>，
        系数 <M>{String.raw`2,3,-1`}</M> 不全为零。这样的“非零关系”就表示三个向量之间存在冗余。
      </p>
      <p>
        为什么用“等于零向量”来定义？因为如果有一个向量能被其余表示，例如{' '}
        <M>{String.raw`\boldsymbol{\alpha}_r=k_1\boldsymbol{\alpha}_1+\cdots+k_{r-1}\boldsymbol{\alpha}_{r-1}`}</M>，
        移项就得到
      </p>
      <Eq>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_{r-1}\boldsymbol{\alpha}_{r-1}-\boldsymbol{\alpha}_r=\boldsymbol{0},`}</Eq>
      <p>
        系数中 <M>{String.raw`-\boldsymbol{\alpha}_r`}</M> 的系数是 <M>{String.raw`-1\ne0`}</M>。
        反过来，只要有一个不全为零的系数使组合为零，取其中系数不为零的那一项，把它解出来，就能得到“这一项由其余项表示”。
        两种说法在向量个数至少为 2 时等价（边界情形下面会单独说明）。所以“存在非零关系”是一个对称、统一的好定义。
      </p>

      <Definition label="定义 3.2.4" title="线性相关与线性无关">
        <p>
          设 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\ldots,\boldsymbol{\alpha}_m`}</M>{' '}
          是 <M>{String.raw`\mathbb{R}^n`}</M> 中的向量组。如果存在一组<strong>不全为零</strong>的实数{' '}
          <M>{String.raw`k_1,k_2,\ldots,k_m`}</M>，使得
        </p>
        <Eq>{String.raw`k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_m\boldsymbol{\alpha}_m
=\boldsymbol{0},`}</Eq>
        <p>
          则称向量组 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M>{' '}
          <strong>线性相关</strong>；如果上式只有在{' '}
          <M>{String.raw`k_1=k_2=\cdots=k_m=0`}</M> 时才成立（即不存在不全为零的系数使组合为零），
          则称它们<strong>线性无关</strong>。
        </p>
        <p>
          这里的 <M>{String.raw`\boldsymbol{0}`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的零向量；
          系数 <M>{String.raw`k_1,\ldots,k_m`}</M> 是变量，不是给定的数。
        </p>
      </Definition>

      <p>
        特别提醒：等号右边的零向量是自己的；<strong>所有系数都为 0 时等式总是成立</strong>，
        所以“线性相关”的关键是“能不能找到不全为零的系数”，而不是“能不能让组合为零”。
        证明线性无关，就必须证明不存在这样的非零系数——通常先设一个一般的组合等于零，再推出所有系数都为 0。
      </p>

      <Insight title="“相关”与“某个向量可由其余表示”的边界">
        <p>
          当 <M>m\ge2</M> 时，下面两句话等价：
        </p>
        <ul>
          <li>
            <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 线性相关；
          </li>
          <li>
            至少有一个 <M>{String.raw`\boldsymbol{\alpha}_r`}</M> 可由其余 <M>m-1</M> 个向量线性表示。
          </li>
        </ul>
        <p>
          <strong>证明：</strong>“⇒”设 <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol{0}`}</M>，
          且某个 <M>{String.raw`k_r\ne0`}</M>。移项并除以 <M>{String.raw`k_r`}</M>，得
          <M>{String.raw`\boldsymbol{\alpha}_r=-\sum_{i\ne r}\frac{k_i}{k_r}\boldsymbol{\alpha}_i`}</M>，
          所以 <M>{String.raw`\boldsymbol{\alpha}_r`}</M> 可由其余向量表示。
          “⇐”若 <M>{String.raw`\boldsymbol{\alpha}_r`}</M> 能由其余向量表示，移项后就得到一个系数{' '}
          <M>{String.raw`-1`}</M> 不为零的零组合，所以整个向量组线性相关。
        </p>
        <p>
          <strong>边界：</strong>单个向量时，“其余 <M>m-1</M> 个”是空的，上面第二句话没有通常的意义。
          这时只好回到定义：<M>{String.raw`k\boldsymbol{\alpha}=\boldsymbol{0}`}</M> 有非零解{' '}
          <M>{String.raw`k`}</M> 当且仅当 <M>{String.raw`\boldsymbol{\alpha}=\boldsymbol{0}`}</M>。
          另外，零向量不管出现在哪个向量组里都会带来相关系数（它自己的系数取 1，其余取 0），
          所以“含零向量必相关”是一条独立于上面的判断。
        </p>
      </Insight>

      <h4>2. 几何：共线与共面</h4>
      <p>
        把向量的起点都放在原点，线性相关的几何图像就非常直观：
      </p>
      <ul>
        <li>
          <strong>两个二维向量：</strong>相关 ⇔ 共线（方向相同或相反，其中一个可能是零向量）；
          无关 ⇔ 不共线。两个向量共线时，一个就是另一个的倍数。
        </li>
        <li>
          <strong>三个三维向量：</strong>相关 ⇔ 共面（都在同一个过原点的平面内）；
          无关 ⇔ 不共面。注意“共面”说的是以原点为起点的三个箭头落在同一个过原点的平面里，
          而不是“任意三个向量总能放进一张纸”——空间中不共面的三个方向不能被压进一个平面。
        </li>
        <li>
          <strong>两个三维向量：</strong>相关仍等价于共线；两个三维向量若不共线，它们本身是无关的
          （虽然它们确定了一个平面）。
        </li>
        <li>
          <strong>零向量：</strong>它在原点，方向任意，但<M>{String.raw`1\cdot\boldsymbol{0}=\boldsymbol{0}`}</M>{' '}
          已经给出非零关系，所以只要含零向量就相关。
        </li>
      </ul>
      <p>
        “相关”的几何意思是“方向有重叠”：二维中三根箭头可以共线，三维中箭头可以落在同一平面；
        而“无关”则意味着“每个向量都提供了一个新的方向”。
      </p>

      <Figure
        label="图 3.4"
        caption={
          <>
            二维中的线性相关与线性无关。① <M>{String.raw`\boldsymbol{v}_1=(2,1)`}</M>、
            <M>{String.raw`\boldsymbol{v}_2=(4,2)=2\boldsymbol{v}_1`}</M> 共线，存在非零关系{' '}
            <M>{String.raw`2\boldsymbol{v}_1-\boldsymbol{v}_2=\boldsymbol{0}`}</M>，所以相关。
            ② <M>{String.raw`\boldsymbol{v}_1=(2,1)`}</M>、<M>{String.raw`\boldsymbol{v}_2=(-1,2)`}</M>{' '}
            不共线，若 <M>{String.raw`k_1\boldsymbol{v}_1+k_2\boldsymbol{v}_2=\boldsymbol{0}`}</M>，
            只能有 <M>{String.raw`k_1=k_2=0`}</M>，所以无关。③{' '}
            <M>{String.raw`\boldsymbol{a}=(2,0)`}</M>、<M>{String.raw`\boldsymbol{b}=(0,2)`}</M>、
            <M>{String.raw`\boldsymbol{c}=(1,1)`}</M> 满足 <M>{String.raw`\boldsymbol{c}=\tfrac12\boldsymbol{a}+\tfrac12\boldsymbol{b}`}</M>，
            即 <M>{String.raw`\boldsymbol{a}+\boldsymbol{b}-2\boldsymbol{c}=\boldsymbol{0}`}</M>，
            三个向量相关；但其中 <M>{String.raw`\boldsymbol{a},\boldsymbol{b}`}</M> 本身无关。
            ④ 含零向量的向量组 <M>{String.raw`\{\boldsymbol{\alpha},\boldsymbol{0}\}`}</M> 必相关：
            <M>{String.raw`0\cdot\boldsymbol{\alpha}+1\cdot\boldsymbol{0}=\boldsymbol{0}`}</M>。
            三维时把“共线”换成“共面”（三个向量落在同一过原点的平面内）即可作类似判断。
          </>
        }
      >
        <div
          className="figure-scroll"
          tabIndex={0}
          role="group"
          aria-label="图 3.4 二维中线性相关与线性无关的几何对照（窄屏可左右滑动）"
        >
          <DependenceFigure />
        </div>
      </Figure>

      <h4>3. 相关性的基本性质</h4>
      <p>
        下面几条性质几乎每道相关/无关的题都会用到。它们都能直接从定义推出；证明过程中不需要任何新工具。
      </p>

      <Theorem label="定理 3.2.3" title="线性相关性的基本性质">
        <p>
          设 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 是{' '}
          <M>{String.raw`\mathbb{R}^n`}</M> 中的向量组（<M>m\ge1</M>）。则：
        </p>
        <ol>
          <li>
            单个向量 <M>{String.raw`\boldsymbol{\alpha}`}</M> 线性相关 ⇔{' '}
            <M>{String.raw`\boldsymbol{\alpha}=\boldsymbol{0}`}</M>。因此，含零向量的向量组必线性相关。
          </li>
          <li>
            若一个向量组的一部分线性相关，则整个向量组线性相关；等价地，若整个向量组线性无关，
            则它的任意部分组都线性无关。
          </li>
          <li>
            若 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 线性无关，
            则对任意向量 <M>{String.raw`\boldsymbol{\beta}`}</M>：
            <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m,\boldsymbol{\beta}`}</M>{' '}
            线性相关 ⇔ <M>{String.raw`\boldsymbol{\beta}`}</M> 可由{' '}
            <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 线性表示。
          </li>
          <li>
            若 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 线性无关，
            且 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由它们线性表示，则表示系数唯一。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>（1）若 <M>{String.raw`\boldsymbol{\alpha}=\boldsymbol{0}`}</M>，
          则 <M>{String.raw`1\cdot\boldsymbol{\alpha}=\boldsymbol{0}`}</M>，系数 1 不为零，所以相关。
          若 <M>{String.raw`\boldsymbol{\alpha}\ne\boldsymbol{0}`}</M>，设{' '}
          <M>{String.raw`k\boldsymbol{\alpha}=\boldsymbol{0}`}</M>；取 <M>{String.raw`\boldsymbol{\alpha}`}</M>{' '}
          的一个非零分量 <M>{String.raw`a_i`}</M>，由 <M>{String.raw`ka_i=0`}</M> 得{' '}
          <M>{String.raw`k=0`}</M>。只有一个向量时“只有零系数”成立，所以无关。
          若组中含零向量，令它自己的系数为 1、其余为 0，就得到非零关系，所以整组相关。
        </p>
        <p>
          （2）设部分组 <M>{String.raw`\boldsymbol{\alpha}_{i_1},\ldots,\boldsymbol{\alpha}_{i_r}`}</M> 线性相关，
          即有不全为零的系数 <M>{String.raw`c_1,\ldots,c_r`}</M> 使{' '}
          <M>{String.raw`c_1\boldsymbol{\alpha}_{i_1}+\cdots+c_r\boldsymbol{\alpha}_{i_r}=\boldsymbol{0}`}</M>。
          在原向量组中，让这几个系数取上述值，其余向量的系数取 0，仍得到零组合，且系数仍不全为零，
          所以整个向量组线性相关。后一句是前一句的逆否命题。
        </p>
        <p>
          （3）“⇒”：若 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M>{' '}
          表示，设 <M>{String.raw`\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m`}</M>，
          则
          <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m+(-1)\boldsymbol{\beta}=\boldsymbol{0}`}</M>，
          其中 <M>{String.raw`\boldsymbol{\beta}`}</M> 的系数 <M>{String.raw`-1\ne0`}</M>，
          所以 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m,\boldsymbol{\beta}`}</M> 线性相关。
        </p>
        <p>
          “⇐”：设 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m,\boldsymbol{\beta}`}</M>{' '}
          线性相关，则有不全为零的系数 <M>{String.raw`c_1,\ldots,c_m,c`}</M> 使
        </p>
        <Eq>{String.raw`c_1\boldsymbol{\alpha}_1+\cdots+c_m\boldsymbol{\alpha}_m+c\boldsymbol{\beta}=\boldsymbol{0}.`}</Eq>
        <p>
          若 <M>{String.raw`c=0`}</M>，则 <M>{String.raw`c_1\boldsymbol{\alpha}_1+\cdots+c_m\boldsymbol{\alpha}_m=\boldsymbol{0}`}</M>{' '}
          且 <M>{String.raw`c_1,\ldots,c_m`}</M> 不全为零，这与 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M>{' '}
          线性无关矛盾。所以 <M>{String.raw`c\ne0`}</M>，于是
        </p>
        <Eq>{String.raw`\boldsymbol{\beta}=-\frac{c_1}{c}\boldsymbol{\alpha}_1-\cdots-\frac{c_m}{c}\boldsymbol{\alpha}_m,`}</Eq>
        <p>
          即 <M>{String.raw`\boldsymbol{\beta}`}</M> 可由 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M>{' '}
          线性表示。
        </p>
        <p>
          （4）设 <M>{String.raw`\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m
          =l_1\boldsymbol{\alpha}_1+\cdots+l_m\boldsymbol{\alpha}_m`}</M>。两式相减得
          <M>{String.raw`(k_1-l_1)\boldsymbol{\alpha}_1+\cdots+(k_m-l_m)\boldsymbol{\alpha}_m=\boldsymbol{0}`}</M>。
          由 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 线性无关，只有零系数，
          即 <M>{String.raw`k_i-l_i=0`}</M>，所以 <M>{String.raw`k_i=l_i`}</M>（<M>i=1,\ldots,m</M>）。∎
        </p>
      </Theorem>

      <p>
        定理 3.2.3 的（3）可以这样理解：<strong>无关组是“没有冗余的”；往里再加一个向量，</strong>
        如果这个新向量在原来的张成集合里（能表示），就必然产生冗余；如果它不在，加入后仍然无关。
        第（4）条则回答了我们前面的问题：<strong>只有当向量组线性无关时，表示系数才保证唯一。</strong>
        例 3.6 中的两个向量线性相关（<M>{String.raw`\boldsymbol{\alpha}_2=2\boldsymbol{\alpha}_1`}</M>），
        所以同一个目标有多组系数。
      </p>
      <p>
        反过来，整体相关不一定推出部分相关。在 <M>{String.raw`\mathbb{R}^2`}</M> 中，{' '}
        <M>{String.raw`\{(1,1),(2,3),(3,4)\}`}</M> 满足{' '}
        <M>{String.raw`(1,1)+(2,3)=(3,4)`}</M>，所以三者相关；但前两个向量不成比例，二者无关。
        同样，部分无关也不一定推出整体无关：往无关组里添一个能由它们表示的向量，就可能变相关。
      </p>

      <Insight title="预告：向量个数多于维数时一定相关">
        <p>
          在 <M>{String.raw`\mathbb{R}^2`}</M> 中任意取 3 个向量，它们一定线性相关；在{' '}
          <M>{String.raw`\mathbb{R}^3`}</M> 中任意取 4 个向量，也一定线性相关。
          更一般地：<strong>在 <M>{String.raw`\mathbb{R}^n`}</M> 中，任意 <M>{String.raw`m>n`}</M>{' '}
          个向量必线性相关。</strong>
        </p>
        <p>
          二维的直观是：若前两个向量不共线，第三个一定落在它们张成的平面里，因此能被它们表示，添进去就产生冗余；
          若前两个已经共线，那么整个向量组早就相关了。三维同理：三个向量若共面，第四个又在这个平面里，必相关；
          若三个向量已经共面，则先头就相关。严格证明需要“未知量个数多于方程个数时齐次方程组有非零解”，
          这会在 §3.2.3 用矩阵与秩给出；本节先记住结论及其条件：比较的是<strong>向量个数</strong>{' '}
          <M>m</M> 与<strong>空间维数</strong> <M>n</M> 的大小，而不是单个向量的分量“看起来复杂不复杂”。
        </p>
      </Insight>

      <Pitfall title="相关、无关判断里的三个坑">
        <ul>
          <li>
            <strong>把“存在非零关系”与“任意系数都不为零”混为一谈。</strong>线性相关只要求找到一组<strong>不全为零</strong>的系数；
            其他系数可以为 0，其中一个非零就够了。
          </li>
          <li>
            <strong>整体相关 ⇏ 任意部分都相关。</strong>例：<M>{String.raw`(1,1),(2,3),(3,4)`}</M> 三者相关，
            但前两个无关。做题时不能由“三个向量相关”推出“任意两个都相关”。
          </li>
          <li>
            <strong>要证无关，不能只举几个特例。</strong>“找不到明显关系”不等于无关；必须设出一般的{' '}
            <M>{String.raw`k_1,\ldots,k_m`}</M>，由组合为零推出全部系数为 0。反过来，要证相关，只要给出一组不全为零的系数
            并验证零组合即可。
          </li>
        </ul>
      </Pitfall>

      <ExamNote title="相关/无关：阅卷人想看到什么">
        <p>
          <strong>1. 判相关，写出非零关系。</strong>“因为 <M>{String.raw`2\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2=\boldsymbol{0}`}</M>，
          且系数 <M>{String.raw`2,-1`}</M> 不全为零，所以线性相关。”这一句话就包含了定义、系数和检验。
          不要只写“看得出相关”。
        </p>
        <p>
          <strong>2. 判无关，从一般组合出发。</strong>设 <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol{0}`}</M>，
          比较每个分量得到方程组，解出 <M>{String.raw`k_1=\cdots=k_m=0`}</M>，才能说“只有零系数，故无关”。
          只验证“两两不成比例”对三个及以上的向量是不够的。
        </p>
        <p>
          <strong>3. 含参数，分情况写结论。</strong>通常得到形如 <M>{String.raw`(1-t)z=0`}</M> 的式子：
          先讨论 <M>{String.raw`1-t=0`}</M>（可能相关，并给出非零关系），再讨论 <M>{String.raw`1-t\ne0`}</M>{' '}
          （推出只有零解，故无关）。最后用一句话汇总：“当 <M>{String.raw`t=...`}</M> 时相关；当{' '}
          <M>{String.raw`t\ne...`}</M> 时无关。”
        </p>
        <p>
          <strong>4. 利用几何与性质检查。</strong>二维看共线，三维看共面；含零向量必相关；
          整体无关则部分无关；向量个数多于维数必相关。这些可以用来预判答案，但答题时仍要回到定义或性质写出理由。
        </p>
      </ExamNote>

      <Example
        label="例 3.9"
        title="用定义判断线性相关与线性无关"
        tag="定义"
        problem={
          <>
            <p>用定义判断下列向量组的线性相关性；若线性相关，写出一个非零线性关系：</p>
            <p>
              （1）<M>{String.raw`\boldsymbol{\alpha}_1=(3,1)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\alpha}_2=(-6,-2)^{\mathrm{T}}`}</M>；
            </p>
            <p>
              （2）<M>{String.raw`\boldsymbol{\beta}_1=(1,1,0)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}_2=(0,1,1)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}_3=(1,0,1)^{\mathrm{T}}`}</M>；
            </p>
            <p>
              （3）<M>{String.raw`\boldsymbol{\gamma}_1=(1,3,-1)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\gamma}_2=(0,1,2)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\gamma}_3=(2,7,0)^{\mathrm{T}}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            （1）观察成比例关系；（2）设一般组合等于零，证明只有零系数；
            （3）试着把第三个向量写成前两个的组合，再用定义核对。
          </>
        }
        solution={
          <>
            <p>
              （1）因为 <M>{String.raw`\boldsymbol{\alpha}_2=-2\boldsymbol{\alpha}_1`}</M>，所以
              <M>{String.raw`2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2=\boldsymbol{0}`}</M>，
              系数 <M>{String.raw`2,1`}</M> 不全为零，故线性相关。
            </p>
            <p>
              （2）设 <M>{String.raw`k_1\boldsymbol{\beta}_1+k_2\boldsymbol{\beta}_2+k_3\boldsymbol{\beta}_3=\boldsymbol{0}`}</M>。
              比较三个分量，得
            </p>
            <Eq>{String.raw`\begin{cases}
k_1+k_3=0,\\
k_1+k_2=0,\\
k_2+k_3=0.
\end{cases}`}</Eq>
            <p>
              由第 1 式 <M>{String.raw`k_3=-k_1`}</M>，由第 2 式 <M>{String.raw`k_2=-k_1`}</M>；
              代入第 3 式得 <M>{String.raw`-k_1-k_1=-2k_1=0`}</M>，所以 <M>{String.raw`k_1=0`}</M>，
              进而 <M>{String.raw`k_2=k_3=0`}</M>。只有零系数，故线性无关。
            </p>
            <p>
              （3）观察前两个向量的组合：
              <M>{String.raw`2\boldsymbol{\gamma}_1+\boldsymbol{\gamma}_2
              =(2,6,-2)^{\mathrm{T}}+(0,1,2)^{\mathrm{T}}=(2,7,0)^{\mathrm{T}}=\boldsymbol{\gamma}_3`}</M>。
              所以 <M>{String.raw`2\boldsymbol{\gamma}_1+\boldsymbol{\gamma}_2-\boldsymbol{\gamma}_3=\boldsymbol{0}`}</M>，
              系数不全为零，故线性相关。
            </p>
            <p>
              顺便注意：（3）中的 <M>{String.raw`\boldsymbol{\gamma}_1,\boldsymbol{\gamma}_2`}</M> 不成比例，
              二者线性无关；但加入 <M>{String.raw`\boldsymbol{\gamma}_3`}</M> 后就变成相关。
              这正说明“整体相关”不推出“部分相关”。
            </p>
          </>
        }
        keyPoint={
          <>
            判相关：找到一组不全为零的系数并验证零组合。判无关：设一般系数，证明只能全为零。
            对于 <M>{String.raw`\mathbb{R}^3`}</M> 中的三个向量，两两不成比例还不保证整体无关，必须联立证明。
          </>
        }
        pitfall={
          <>
            判断（2）时只检查“两两不成比例”就结束；判断（3）时只写出关系式却不检查系数是否不全为零；
            把（3）中“前两个无关”误当成“整个组无关”。
          </>
        }
        method={<>先试成比例/相加减的关系 → 找到非零关系判相关；若找不到，设一般系数列方程、证明只有零解 → 无关。</>}
      />

      <Example
        label="例 3.10"
        title="含参数的向量组何时线性相关"
        tag="参数"
        problem={
          <>
            <p>
              设 <M>{String.raw`\boldsymbol{\alpha}_1=(1,0,2)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\alpha}_2=(0,1,-1)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\alpha}_3=(2,1,t)^{\mathrm{T}}`}</M> 属于{' '}
              <M>{String.raw`\mathbb{R}^3`}</M>。问 <M>t</M> 取何值时这三个向量线性相关？
              <M>t</M> 取何值时线性无关？当相关时，写出一个非零线性关系。
            </p>
          </>
        }
        idea={
          <>
            按定义，设 <M>{String.raw`x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2+z\boldsymbol{\alpha}_3=\boldsymbol{0}`}</M>，
            得到关于 <M>x,y,z</M> 的齐次方程组。参数 <M>t</M> 出现的位置会决定它是“只有零解”还是“有非零解”，
            分情况讨论 <M>t</M>。
          </>
        }
        solution={
          <>
            <p>
              设 <M>{String.raw`x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2+z\boldsymbol{\alpha}_3=\boldsymbol{0}`}</M>，
              比较三个分量，得
            </p>
            <Eq>{String.raw`\begin{cases}
x+2z=0,\\
y+z=0,\\
2x-y+tz=0.
\end{cases}`}</Eq>
            <p>
              由第 1 式 <M>{String.raw`x=-2z`}</M>，由第 2 式 <M>{String.raw`y=-z`}</M>。
              代入第 3 式：
            </p>
            <Eq>{String.raw`2(-2z)-(-z)+tz=(-4+1+t)z=(t-3)z=0.`}</Eq>
            <p>
              当 <M>{String.raw`t\ne3`}</M> 时，<M>{String.raw`t-3\ne0`}</M>，所以 <M>z=0</M>，
              进而 <M>{String.raw`x=0,y=0`}</M>；只有零系数，故线性无关。
            </p>
            <p>
              当 <M>{String.raw`t=3`}</M> 时，第 3 式自动成立，<M>{String.raw`x=-2z`}</M>、
              <M>{String.raw`y=-z`}</M>，<M>z</M> 可以任取。取 <M>z=1</M>，得{' '}
              <M>{String.raw`x=-2,y=-1`}</M>，于是
            </p>
            <Eq>{String.raw`-2\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3=\boldsymbol{0},`}</Eq>
            <p>
              即 <M>{String.raw`\boldsymbol{\alpha}_3=2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M>
              （检验：<M>{String.raw`(2,1,3)^{\mathrm{T}}=(2,0,4)^{\mathrm{T}}+(0,1,-1)^{\mathrm{T}}`}</M>），
              系数不全为零，故线性相关。
            </p>
            <p>
              综上：当 <M>{String.raw`t=3`}</M> 时线性相关，且{' '}
              <M>{String.raw`-2\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3=\boldsymbol{0}`}</M>；
              当 <M>{String.raw`t\ne3`}</M> 时线性无关。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数的“相关/无关”问题，关键是得到形如 <M>{String.raw`(t-3)z=0`}</M> 的方程：
            <M>{String.raw`t=3`}</M> 时 <M>z</M> 自由（有非零解，相关）；<M>{String.raw`t\ne3`}</M>{' '}
            时只能 <M>z=0</M>（只有零解，无关）。相关时要选一组非零解写出关系。
          </>
        }
        pitfall={
          <>
            由 <M>{String.raw`(t-3)z=0`}</M> 直接断言 <M>z=0</M>，忘记讨论 <M>{String.raw`t=3`}</M>；
            只验证了 <M>{String.raw`t=3`}</M> 时相关，不说明 <M>{String.raw`t\ne3`}</M> 时无关；
            写出的关系式系数全为零，不能说明相关。
          </>
        }
        method={<>设 <M>x,y,z</M> → 列齐次方程组 → 消元成 <M>{String.raw`(t-3)z=0`}</M> → 按 <M>{String.raw`t=3`}</M> 与 <M>{String.raw`t\ne3`}</M> 分类 → 相关时取一组非零解写关系。</>}
      />

      <p>
        学到这里，我们已经能用定义判断相关/无关、用方程处理线性表示与含参数问题。但每次都要“设系数、解方程”，
        如果向量个数多、维数高，就会很繁琐。下一小节 §3.2.3 会把这件事系统化：
        把向量按列排成矩阵，用初等行变换与秩，给出“线性相关 ⇔ 秩小于向量个数”的判定法，
        并严格证明本节预告的“向量个数多于维数必相关”。到 §3.3，我们还会看到：在这个算法里，
        主元列恰好给出一个“没有冗余”的极大无关组。
      </p>

      <Connection label="知识连接">
        <p>
          <strong>向 §3.2.3 过渡：</strong>线性表示的方程组{' '}
          <M>{String.raw`(\boldsymbol{\alpha}_1\ \cdots\ \boldsymbol{\alpha}_m)(k_1,\ldots,k_m)^{\mathrm{T}}=\boldsymbol{\beta}`}</M>
          与齐次方程组{' '}
          <M>{String.raw`(\boldsymbol{\alpha}_1\ \cdots\ \boldsymbol{\alpha}_m)(k_1,\ldots,k_m)^{\mathrm{T}}=\boldsymbol{0}`}</M>
          是接下来判定相关/无关与表示系数的核心。把向量按<strong>列</strong>排成矩阵，是第三章最重要的操作习惯；
          下一小节会解释为什么必须按列排，以及秩如何统一“有解/无解/解唯一”。
        </p>
        <p>
          <strong>向 §3.3、§3.4 过渡：</strong>“线性相关”意味着存在冗余向量。§3.3 会从中选出不含冗余的极大无关组，
          并定义向量组的秩；§3.4 会把极大无关组升级为子空间的基，把表示系数升级为坐标。
          在本体论层面，本节“无关组的表示系数唯一”（定理 3.2.3）正是 §3.4“基下坐标唯一”的雏形。
        </p>
        <p>
          <strong>与第二章、第四章的联系：</strong>向量按列排成的矩阵，其秩将在 §3.3.2 被证明等于行秩与列秩；
          齐次方程组何时有非零解、非齐次方程组何时有解，是第四章线性方程组的主题。本节先给出“有解/无解”的表示语言，
          第四章会把它推广到解的结构与通解。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            线性组合 <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m`}</M>；
            线性表示 <M>{String.raw`\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m`}</M>{' '}
            就是“以 <M>{String.raw`\boldsymbol{\alpha}_j`}</M> 为列的方程组有解”。表示系数可能不唯一。
          </>,
          <>
            两个向量组等价 = 互相线性表示；等价是等价关系（反身、对称、传递），但不是相等，也不要求向量个数相同。
            证明等价必须证两个方向。
          </>,
          <>
            线性相关：存在<strong>不全为零</strong>的系数使 <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol{0}`}</M>；
            线性无关：只有全零系数才使组合为零。几何上二维看共线、三维看共面。
          </>,
          <>
            基本性质：含零向量必相关；单个向量相关 ⇔ 它是零向量；部分相关 ⇒ 整体相关；
            无关组添加 <M>{String.raw`\boldsymbol{\beta}`}</M> 后相关 ⇔ <M>{String.raw`\boldsymbol{\beta}`}</M> 可由原组表示；
            无关组的表示系数唯一。
          </>,
          <>
            在 <M>{String.raw`\mathbb{R}^n`}</M> 中，向量个数 <M>{String.raw`m>n`}</M> 时必相关（下一小节严格证明）。
            判相关要给出非零关系；判无关要从一般组合推出所有系数为零；含参数要分类讨论。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §3.2.1–3.2.2"
        title="五个小问题，检查线性表示、等价与线性相关性"
        intro={<>先独立完成，再提交；解析会给出关键步骤与易错点。</>}
        questions={questions}
      />
    </>
  );
}
