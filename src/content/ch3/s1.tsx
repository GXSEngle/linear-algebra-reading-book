import { VectorGeometryFigure } from '@/components/figures/ch3-s1-vector-geometry';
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
/*  In-section quiz (§3.1)                                             */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch3-s1-q1',
    type: 'single',
    layer: 'L1',
    tag: '概念辨析',
    prompt: <>下列说法中，正确的是（　）。</>,
    options: [
      <>向量 <M>{String.raw`(1,2)`}</M> 与 <M>{String.raw`(2,1)`}</M> 是同一个向量。</>,
      <>
        若 <M>{String.raw`\boldsymbol{\alpha}\in\mathbb{R}^4`}</M>，则{' '}
        <M>{String.raw`\boldsymbol{\alpha}`}</M> 恰有 4 个分量。
      </>,
      (
        <>
          <M>{String.raw`(1,2,3)`}</M> 是 <M>{String.raw`\mathbb{R}^4`}</M> 中的向量。
        </>
      ),
      <>两个向量的维数不同时，可以把维数较少的向量补 0 后再相加。</>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          B 对：<M>{String.raw`\mathbb{R}^4`}</M> 由所有 4 维向量组成，每个向量的分量个数都是 4。
        </p>
        <p>
          A 错：向量是“有顺序”的数组，<M>{String.raw`(1,2)`}</M> 与{' '}
          <M>{String.raw`(2,1)`}</M> 的第 1、2 个分量对调了，不是同一个向量。
        </p>
        <p>
          C 错：<M>{String.raw`(1,2,3)`}</M> 只有 3 个分量，属于{' '}
          <M>{String.raw`\mathbb{R}^3`}</M>，不属于 <M>{String.raw`\mathbb{R}^4`}</M>。
        </p>
        <p>
          D 错：加法只在同一空间内定义，<M>{String.raw`\mathbb{R}^2`}</M> 中的向量与{' '}
          <M>{String.raw`\mathbb{R}^3`}</M> 中的向量不能直接相加；补 0 之后得到的是另一个 3 维向量，
          不是原来两个向量的和。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“分量个数相同”与“向量相等”混为一谈；把不同维数的向量强行“补 0”相加。
        维数是向量身份的一部分。
      </>
    ),
  },
  {
    id: 'ch3-s1-q2',
    type: 'numeric',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        设 <M>{String.raw`(x,3,-1)^{\mathrm{T}}=(2,y+1,z+2)^{\mathrm{T}}`}</M>，则{' '}
        <M>{String.raw`x+y+z=`}</M> ______。
      </>
    ),
    answer: 1,
    answerText: <>1</>,
    explanation: (
      <>
        <p>两个向量相等，对应分量逐一相等：</p>
        <p>
          <M>{String.raw`x=2`}</M>；<M>{String.raw`y+1=3\Rightarrow y=2`}</M>；
          <M>{String.raw`z+2=-1\Rightarrow z=-3`}</M>。
        </p>
        <p>
          所以 <M>{String.raw`x+y+z=2+2+(-3)=1`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        由 <M>{String.raw`z+2=-1`}</M> 得 <M>{String.raw`z=-3`}</M> 而不是 <M>{String.raw`-1`}</M>；
        解出 <M>{String.raw`y`}</M> 时漏掉加 1。
      </>
    ),
  },
  {
    id: 'ch3-s1-q3',
    type: 'multiple',
    layer: 'L1',
    tag: '概念辨析',
    prompt: <>关于 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量，下列说法正确的有（多选）：</>,
    options: [
      <>
        <M>{String.raw`\mathbb{R}^3`}</M> 中任意两个向量之和仍是 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量。
      </>,
      (
        <>
          <M>{String.raw`(1,2,3)+(-1,-2,-3)`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 的零向量。
        </>
      ),
      (
        <>
          <M>{String.raw`\mathbb{R}^3`}</M> 的零向量只有 <M>{String.raw`(0,0,0)^{\mathrm{T}}`}</M> 一个。
        </>
      ),
      (
        <>
          <M>{String.raw`3(1,0,0)=(3,0)`}</M>。
        </>
      ),
    ],
    correct: [0, 1, 2],
    explanation: (
      <>
        <p>
          A 对：向量相加逐分量进行，结果仍有 3 个分量，所以仍在{' '}
          <M>{String.raw`\mathbb{R}^3`}</M> 中。
        </p>
        <p>
          B 对：<M>{String.raw`(1+(-1),\,2+(-2),\,3+(-3))=(0,0,0)`}</M>。
        </p>
        <p>
          C 对：零向量要求每个分量都为 0；在 <M>{String.raw`\mathbb{R}^3`}</M> 中满足这一点的向量只有{' '}
          <M>{String.raw`(0,0,0)^{\mathrm{T}}`}</M>。
        </p>
        <p>
          D 错：<M>{String.raw`3(1,0,0)=(3,0,0)`}</M>，不能把 3 维向量写成 2 维向量。
        </p>
      </>
    ),
    pitfall: (
      <>
        把零向量写成数 0，或写错分量个数；数乘时漏掉某个分量。
      </>
    ),
  },
  {
    id: 'ch3-s1-q4',
    type: 'boolean',
    layer: 'L2',
    tag: '概念辨析',
    prompt: (
      <>
        判断：<M>{String.raw`\mathbb{R}^3`}</M> 中的向量 <M>{String.raw`(1,2,3)`}</M> 与{' '}
        <M>{String.raw`\mathbb{R}^4`}</M> 中的向量 <M>{String.raw`(1,2,3,0)`}</M> 相等。
      </>
    ),
    answer: false,
    trueLabel: '正确',
    falseLabel: '错误',
    explanation: (
      <>
        <p>
          两个向量相等，要求它们在同一空间中有相同的维数，并且每个对应分量都相等。
          <M>{String.raw`(1,2,3)`}</M> 是 3 维向量，<M>{String.raw`(1,2,3,0)`}</M> 是 4 维向量，
          维数不同，不能说它们相等。
        </p>
        <p>
          “末尾补 0”只能把 3 维向量改写成一个 4 维向量，但改写后已经是{' '}
          <M>{String.raw`\mathbb{R}^4`}</M> 中的对象，不再是原来的 <M>{String.raw`\mathbb{R}^3`}</M> 向量。
        </p>
      </>
    ),
    pitfall: (
      <>
        以为“补 0 不改变向量”；实际上向量的维数属于它所在的空间，不同维数的向量不比较相等。
      </>
    ),
  },
  {
    id: 'ch3-s1-q5',
    type: 'matrix',
    layer: 'L2',
    tag: '基础',
    prompt: (
      <>
        设 <M>{String.raw`\boldsymbol{\alpha}=(2,-1,3)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\boldsymbol{\beta}=(0,4,-2)^{\mathrm{T}}`}</M>，求{' '}
        <M>{String.raw`2\boldsymbol{\alpha}-\boldsymbol{\beta}`}</M>，写成 3×1 列矩阵：
      </>
    ),
    rows: 3,
    cols: 1,
    answer: [[4], [-6], [8]],
    answerText: (
      <M>{String.raw`\begin{pmatrix}4\\-6\\8\end{pmatrix}`}</M>
    ),
    explanation: (
      <>
        <p>
          先做数乘：<M>{String.raw`2\boldsymbol{\alpha}=(4,-2,6)^{\mathrm{T}}`}</M>。
          再减去 <M>{String.raw`\boldsymbol{\beta}`}</M>（每个分量都要变号）：
        </p>
        <p>
          <M>{String.raw`2\boldsymbol{\alpha}-\boldsymbol{\beta}=(4-0,\ -2-4,\ 6-(-2))^{\mathrm{T}}=(4,-6,8)^{\mathrm{T}}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        忘记给 <M>{String.raw`\boldsymbol{\beta}`}</M> 的所有分量变号，尤其是第三个分量{' '}
        <M>{String.raw`-2`}</M> 被减后应变成 <M>{String.raw`+2`}</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  §3.1 n 维向量空间                                                    */
/* ------------------------------------------------------------------ */

export function Section1() {
  return (
    <>
      <BigQuestion>
        在纸上，我们画得出平面里的箭头，也画得出空间里的箭头。可如果一件事需要 4 个、5 个甚至{' '}
        <M>n</M> 个数才能说清楚——比如一个含 4 个未知量的方程组的解，或一份含 4 种营养成分的配餐——
        箭头还画得出来吗？我们又该怎样“算”一个看不见的箭头？
      </BigQuestion>

      <p className="lead">
        前两章里，<strong>行列式</strong>是一个数，<strong>矩阵</strong>是一张数表。这一章，我们把有顺序的一组数竖起来，
        看成一个整体：<strong>向量</strong>。向量是线性代数最核心的对象——它既能表示方向与位移，也能记录一份数据；
        把向量相加、数乘，再问“谁能由谁合成”，就得到了线性表示、线性相关、秩、基与坐标这一整条主线。
      </p>
      <p>
        别把向量想成“许多互不相干的数”。比如二维向量 <M>{String.raw`(1,2)`}</M> 与{' '}
        <M>{String.raw`(2,1)`}</M> 用的数一样，却是不同的向量；三维向量 <M>{String.raw`(1,2,3)`}</M> 也不是
        “三个各管各的数”，而是<strong>三个按固定顺序排列、共同定位同一个对象的坐标</strong>。理解这一点，
        才知道为什么“把对应分量相加”是向量运算的自然法则，也才不会被后面“维数”和“线性”的说法绕晕。
      </p>

      <h3>一、从箭头到 n 维向量</h3>
      <p>
        先回到最熟悉的画面。平面上从点 <M>O</M> 出发的一个箭头，终点坐标是{' '}
        <M>{String.raw`(x,y)`}</M>；空间中一个箭头，终点坐标是 <M>{String.raw`(x,y,z)`}</M>。
        反过来，只要给出这些坐标，箭头的位置就完全确定了。于是“箭头”这个几何对象，可以等价地记录成
        “一列有顺序的数”。这个观察，正是推广的起点。
      </p>
      <p>
        现在把“2 个数”“3 个数”的限制拿掉。一个解决方案需要 4 个数，一份五天的记录需要 5 个数，
        那就写 4 个、5 个有顺序的数。这样的对象，叫作 <M>n</M> 维向量。先给出严格定义。
      </p>

      <Definition label="定义 3.1.1" title="n 维向量">
        <p>
          由 <M>n</M> 个<strong>有顺序</strong>的实数 <M>{String.raw`a_1,a_2,\ldots,a_n`}</M> 组成的数组，称为一个{' '}
          <M>n</M> <strong>维向量</strong>，记作
        </p>
        <Eq>{String.raw`\boldsymbol{\alpha}=\begin{pmatrix}
a_1\\a_2\\\vdots\\a_n
\end{pmatrix}=(a_1,a_2,\ldots,a_n)^{\mathrm{T}}.`}</Eq>
        <p>
          其中 <M>{String.raw`a_i`}</M> 称为 <M>{String.raw`\boldsymbol{\alpha}`}</M> 的第 <M>i</M>{' '}
          个<strong>分量</strong>（<M>{String.raw`i=1,2,\ldots,n`}</M>），<M>n</M> 称为该向量的<strong>维数</strong>。
          写成上式竖排的形式时称为<strong>列向量</strong>；写成一行{' '}
          <M>{String.raw`(a_1,a_2,\ldots,a_n)`}</M> 时称为<strong>行向量</strong>，
          通常用右上角的 <M>{String.raw`\mathrm{T}`}</M> 表示转置，把列向量写成行向量。
        </p>
        <p>
          全体 <M>n</M> 维实向量组成的集合记作 <M>{String.raw`\mathbb{R}^n`}</M>，读作“<M>R</M> 的{' '}
          <M>n</M> 次方”；若 <M>{String.raw`\boldsymbol{\alpha}`}</M> 是 <M>n</M> 维向量，就记{' '}
          <M>{String.raw`\boldsymbol{\alpha}\in\mathbb{R}^n`}</M>。
        </p>
      </Definition>

      <p>
        这个定义里有两个关键词：<strong>有顺序</strong>、<strong>共同确定</strong>。它们回答了“<M>n</M>{' '}
        维向量为什么不是 <M>n</M> 个互不相关的数”：
      </p>
      <ul>
        <li>
          <strong>顺序不能换。</strong>
          <M>{String.raw`(1,2)`}</M> 与 <M>{String.raw`(2,1)`}</M> 的第 1、2 个分量不同，是两个向量；
          同理 <M>{String.raw`(1,2,3)\ne(3,2,1)`}</M>。
        </li>
        <li>
          <strong>分量对应固定的坐标方向。</strong>在 <M>{String.raw`\mathbb{R}^2`}</M> 中，第 1 个分量沿横轴方向，
          第 2 个分量沿纵轴方向；在 <M>{String.raw`\mathbb{R}^n`}</M> 中，第 <M>i</M> 个分量对应第 <M>i</M>{' '}
          个坐标方向。改动任何一个分量，都会改变整个向量。
        </li>
        <li>
          <strong>运算按位置配对。</strong>两个向量相加，是把同一坐标方向上的分量相加；数乘则把每个分量都乘同一个数。
          后面所有的运算规则，都建立在这种“对应位置”上。
        </li>
      </ul>

      <p>
        今后若没有特别说明，我们都把向量写成列向量；在行文中为了方便，也常用{' '}
        <M>{String.raw`(a_1,a_2,\ldots,a_n)^{\mathrm{T}}`}</M> 表示同一个列向量。这一点与第二章的约定一致：
        <M>n</M> 维列向量就是一个 <M>{String.raw`n\times 1`}</M> 矩阵，<M>n</M> 维行向量就是一个{' '}
        <M>{String.raw`1\times n`}</M> 矩阵。于是第二章学过的“矩阵转置”，正好解释了列向量与行向量之间的转换。
      </p>

      <Insight title="一个向量，三种看法">
        <p>
          <strong>箭头：</strong>在 <M>{String.raw`\mathbb{R}^2`}</M> 中，向量是从原点出发的箭头，终点坐标是{' '}
          <M>{String.raw`(x,y)`}</M>；在 <M>{String.raw`\mathbb{R}^3`}</M> 中也有同样的几何图像。
          通常把箭头的起点放在原点（有向线段平移后仍表示同一个向量）。
        </p>
        <p>
          <strong>坐标：</strong>一个箭头全部由它的坐标确定，因此坐标本身就是向量；说“向量{' '}
          <M>{String.raw`(3,1)`}</M>”就是说“终点在 <M>{String.raw`(3,1)`}</M> 的那个箭头”。
        </p>
        <p>
          <strong>有序数组：</strong>当 <M>{String.raw`n>3`}</M> 时，图画不出来，但“<M>n</M> 个按顺序排列、共同定位”的数组仍然有意义。
          我们保留几何语言作为直觉，把分量运算作为严格计算。
        </p>
      </Insight>

      <Definition label="定义 3.1.2" title="向量相等">
        <p>
          设 <M>{String.raw`\boldsymbol{\alpha}=(a_1,a_2,\ldots,a_n)^{\mathrm{T}}`}</M>，
          <M>{String.raw`\boldsymbol{\beta}=(b_1,b_2,\ldots,b_n)^{\mathrm{T}}`}</M> 都是{' '}
          <M>n</M> 维向量。若对每个 <M>{String.raw`i=1,2,\ldots,n`}</M> 都有{' '}
          <M>{String.raw`a_i=b_i`}</M>，则称 <M>{String.raw`\boldsymbol{\alpha}`}</M> 与{' '}
          <M>{String.raw`\boldsymbol{\beta}`}</M> <strong>相等</strong>，记作{' '}
          <M>{String.raw`\boldsymbol{\alpha}=\boldsymbol{\beta}`}</M>；否则记{' '}
          <M>{String.raw`\boldsymbol{\alpha}\ne\boldsymbol{\beta}`}</M>。
        </p>
        <p>
          维数不同的两个向量不比较相等：<M>{String.raw`\mathbb{R}^2`}</M> 中的向量与{' '}
          <M>{String.raw`\mathbb{R}^3`}</M> 中的向量不是同一空间里的对象。
        </p>
      </Definition>

      <p>
        “相等”是“逐位置”的相等：<strong>同维数 + 每个对应分量都相等</strong>。这看似简单，却是含参数题的标准入口：
        把两个向量写成参数形式，再让对应分量相等，就得到方程组。
      </p>

      <Definition label="定义 3.1.3" title="零向量与负向量">
        <p>
          各分量全为 0 的 <M>n</M> 维向量
        </p>
        <Eq>{String.raw`\boldsymbol{0}=(0,0,\ldots,0)^{\mathrm{T}}`}</Eq>
        <p>
          称为 <M>{String.raw`\mathbb{R}^n`}</M> 的<strong>零向量</strong>；需要强调维数时写作{' '}
          <M>{String.raw`\boldsymbol{0}_n`}</M>。设{' '}
          <M>{String.raw`\boldsymbol{\alpha}=(a_1,\ldots,a_n)^{\mathrm{T}}`}</M>，则
        </p>
        <Eq>{String.raw`-\boldsymbol{\alpha}=(-a_1,-a_2,\ldots,-a_n)^{\mathrm{T}}`}</Eq>
        <p>
          称为 <M>{String.raw`\boldsymbol{\alpha}`}</M> 的<strong>负向量</strong>。
        </p>
      </Definition>

      <p>
        零向量由它的维数确定：<M>{String.raw`\mathbb{R}^2`}</M> 的零向量是 <M>{String.raw`(0,0)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\mathbb{R}^3`}</M> 的零向量是 <M>{String.raw`(0,0,0)^{\mathrm{T}}`}</M>，
        <M>{String.raw`\mathbb{R}^4`}</M> 的零向量是 <M>{String.raw`(0,0,0,0)^{\mathrm{T}}`}</M>。它不是一个数 0，
        而是分量全为 0 的向量；只有在上下文明确了空间之后，才把{' '}
        <M>{String.raw`\boldsymbol{0}_n`}</M> 简写成 <M>{String.raw`\boldsymbol{0}`}</M>。
      </p>

      <h3>二、向量的线性运算</h3>
      <p>
        几何上，两个箭头首尾相接就得到它们的和；把箭头沿原方向（或反方向）拉长、缩短，就得到数乘。
        “按对应坐标方向”做这些事，就得到了向量的两种基本运算。
      </p>

      <Definition label="定义 3.1.4" title="向量的加法与数乘">
        <p>
          设 <M>{String.raw`\boldsymbol{\alpha}=(a_1,\ldots,a_n)^{\mathrm{T}}`}</M>，
          <M>{String.raw`\boldsymbol{\beta}=(b_1,\ldots,b_n)^{\mathrm{T}}`}</M> 同属{' '}
          <M>{String.raw`\mathbb{R}^n`}</M>，<M>{String.raw`k`}</M> 是实数。定义
        </p>
        <Eq>{String.raw`\boldsymbol{\alpha}+\boldsymbol{\beta}=(a_1+b_1,\ldots,a_n+b_n)^{\mathrm{T}},`}</Eq>
        <Eq>{String.raw`k\boldsymbol{\alpha}=(ka_1,ka_2,\ldots,ka_n)^{\mathrm{T}}.`}</Eq>
        <p>
          前者称为向量的<strong>加法</strong>，后者称为<strong>数乘</strong>（实数 <M>k</M> 与向量{' '}
          <M>{String.raw`\boldsymbol{\alpha}`}</M> 相乘）。再规定
        </p>
        <Eq>{String.raw`\boldsymbol{\alpha}-\boldsymbol{\beta}=\boldsymbol{\alpha}+(-\boldsymbol{\beta}),`}</Eq>
        <p>
          称为向量的<strong>减法</strong>。加法与减法只对<strong>同维数</strong>的向量有意义；
          数乘对任意向量都有意义。结果仍然是与原来同维数的向量。
        </p>
      </Definition>

      <p>
        例如 <M>{String.raw`(1,2)+(-3,5)=(-2,7)`}</M>，<M>{String.raw`3(2,-1)=(6,-3)`}</M>。
        加法就是“相同位置相加”，数乘就是“每个位置都乘同一个数”。注意数乘不是只乘第一个分量，也不是把向量里
        所有分量加起来再乘 <M>k</M>。
      </p>
      <p>
        <strong>几何意义。</strong>以原点为起点画出 <M>{String.raw`\boldsymbol{\alpha}`}</M> 与{' '}
        <M>{String.raw`\boldsymbol{\beta}`}</M>，以它们为邻边作平行四边形，其对角线就是{' '}
        <M>{String.raw`\boldsymbol{\alpha}+\boldsymbol{\beta}`}</M>（图 3.2 左）。数乘{' '}
        <M>{String.raw`k\boldsymbol{\alpha}`}</M> 则把 <M>{String.raw`\boldsymbol{\alpha}`}</M>{' '}
        沿着它所在的直线伸缩：<M>{String.raw`k>0`}</M> 时方向相同，<M>{String.raw`k<0`}</M> 时方向相反，
        <M>{String.raw`k=0`}</M> 时得到零向量（图 3.2 中）。减法{' '}
        <M>{String.raw`\boldsymbol{\alpha}-\boldsymbol{\beta}`}</M> 是“从{' '}
        <M>{String.raw`\boldsymbol{\beta}`}</M> 的终点指向 <M>{String.raw`\boldsymbol{\alpha}`}</M>{' '}
        的终点的向量”，这是判断两点相对位置常用的写法。
      </p>

      <Theorem label="定理 3.1.1" title="线性运算的运算律">
        <p>
          设 <M>{String.raw`\boldsymbol{\alpha},\boldsymbol{\beta},\boldsymbol{\gamma}\in\mathbb{R}^n`}</M>，
          <M>{String.raw`k,l\in\mathbb{R}`}</M>，则
        </p>
        <ol>
          <li>
            <M>{String.raw`\boldsymbol{\alpha}+\boldsymbol{\beta}=\boldsymbol{\beta}+\boldsymbol{\alpha}`}</M>（交换律）；
          </li>
          <li>
            <M>{String.raw`(\boldsymbol{\alpha}+\boldsymbol{\beta})+\boldsymbol{\gamma}=\boldsymbol{\alpha}+(\boldsymbol{\beta}+\boldsymbol{\gamma})`}</M>（结合律）；
          </li>
          <li>
            <M>{String.raw`\boldsymbol{\alpha}+\boldsymbol{0}=\boldsymbol{\alpha}`}</M>；
          </li>
          <li>
            <M>{String.raw`\boldsymbol{\alpha}+(-\boldsymbol{\alpha})=\boldsymbol{0}`}</M>；
          </li>
          <li>
            <M>{String.raw`k(l\boldsymbol{\alpha})=(kl)\boldsymbol{\alpha}`}</M>；
          </li>
          <li>
            <M>{String.raw`(k+l)\boldsymbol{\alpha}=k\boldsymbol{\alpha}+l\boldsymbol{\alpha}`}</M>；
          </li>
          <li>
            <M>{String.raw`k(\boldsymbol{\alpha}+\boldsymbol{\beta})=k\boldsymbol{\alpha}+k\boldsymbol{\beta}`}</M>；
          </li>
          <li>
            <M>{String.raw`1\boldsymbol{\alpha}=\boldsymbol{\alpha}`}</M>。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>逐一核对分量。设{' '}
          <M>{String.raw`\boldsymbol{\alpha}=(a_1,\ldots,a_n)^{\mathrm{T}}`}</M>，
          <M>{String.raw`\boldsymbol{\beta}=(b_1,\ldots,b_n)^{\mathrm{T}}`}</M>，
          <M>{String.raw`\boldsymbol{\gamma}=(c_1,\ldots,c_n)^{\mathrm{T}}`}</M>。以（2）为例，左边第{' '}
          <M>i</M> 个分量是
        </p>
        <Eq>{String.raw`(a_i+b_i)+c_i=a_i+(b_i+c_i),`}</Eq>
        <p>
          最后一步用了实数加法的结合律；所以两边在每个位置都相等，向量相等。其余各式同理：交换律、分配律对应实数加法与乘法的
          交换律、结合律、分配律，零向量与负向量对应 <M>{String.raw`a_i+0=a_i`}</M> 与{' '}
          <M>{String.raw`a_i+(-a_i)=0`}</M>。∎
        </p>
      </Theorem>

      <p>
        由定义还可立即得到几个常用式子：对任意向量 <M>{String.raw`\boldsymbol{\alpha}`}</M>，
      </p>
      <Eq>{String.raw`0\boldsymbol{\alpha}=\boldsymbol{0},\qquad k\boldsymbol{0}=\boldsymbol{0},\qquad (-1)\boldsymbol{\alpha}=-\boldsymbol{\alpha}.`}</Eq>
      <p>
        比如 <M>{String.raw`0\boldsymbol{\alpha}`}</M> 的第 <M>i</M> 个分量是 <M>{String.raw`0\cdot a_i=0`}</M>，
        所以它确实是零向量。这些式子以后会反复出现在化简中；注意左边的 0 有时是数，有时是向量，要靠上下文与粗体区分。
      </p>

      <Figure
        label="图 3.2"
        caption={
          <>
            二维、三维向量的加法与数乘。左：<M>{String.raw`\boldsymbol{a}=(2,1)`}</M>，
            <M>{String.raw`\boldsymbol{b}=(1,2)`}</M>，按平行四边形法则{' '}
            <M>{String.raw`\boldsymbol{a}+\boldsymbol{b}=(3,3)`}</M>。中：{' '}
            <M>{String.raw`2\boldsymbol{a}=(4,2)`}</M> 与 <M>{String.raw`\boldsymbol{a}`}</M> 同向，
            <M>{String.raw`-\boldsymbol{a}=(-2,-1)`}</M> 与 <M>{String.raw`\boldsymbol{a}`}</M> 反向，
            三者落在同一条过原点的直线上。右：三维向量{' '}
            <M>{String.raw`P(2,1,1)`}</M>（即 <M>{String.raw`2\boldsymbol{e}_1+\boldsymbol{e}_2+\boldsymbol{e}_3`}</M>）；
            当 <M>{String.raw`n>3`}</M> 时画不出箭头，但仍按同样的坐标规则运算。
          </>
        }
      >
        <div
          className="figure-scroll"
          tabIndex={0}
          role="group"
          aria-label="图 3.2 二维、三维向量与加法、数乘的几何意义（窄屏可左右滑动）"
        >
          <VectorGeometryFigure />
        </div>
      </Figure>

      <p>
        图 3.2 把“对应分量相加”与“数乘”放回了几何背景，也提醒我们：<strong>几何是直觉，分量计算是严格根据。</strong>
        三维以上的空间画不出来，但下面要学的运算律与表示理论完全不依赖画图。接下来我们把“数乘”与“加法”组合起来，
        问一个更有意思的问题：给定一组向量，能否用它们的倍数之和凑出另一个向量？这就是下一节的线性组合。
      </p>

      <h3>三、n 维向量空间 R^n</h3>
      <p>
        到目前为止，我们都在“一堆向量”里做加法和数乘。如果把 <M>{String.raw`\mathbb{R}^n`}</M>{' '}
        连同这两种运算看成一个整体，就得到了线性代数中最基本的舞台。
      </p>

      <Definition label="定义 3.1.5" title="n 维向量空间">
        <p>
          设 <M>n</M> 是正整数。<M>n</M> 维向量的全体 <M>{String.raw`\mathbb{R}^n`}</M>，在定义 3.1.4 的加法与数乘下，
          称为 <M>n</M> 维（实）<strong>向量空间</strong>（vector space）。其中：
        </p>
        <ul>
          <li>
            <strong>加法封闭：</strong>若 <M>{String.raw`\boldsymbol{\alpha},\boldsymbol{\beta}\in\mathbb{R}^n`}</M>，
            则 <M>{String.raw`\boldsymbol{\alpha}+\boldsymbol{\beta}\in\mathbb{R}^n`}</M>；
          </li>
          <li>
            <strong>数乘封闭：</strong>若 <M>{String.raw`\boldsymbol{\alpha}\in\mathbb{R}^n`}</M>，
            <M>{String.raw`k\in\mathbb{R}`}</M>，则 <M>{String.raw`k\boldsymbol{\alpha}\in\mathbb{R}^n`}</M>；
          </li>
          <li>
            加法和数乘满足定理 3.1.1 的八条运算律。
          </li>
        </ul>
      </Definition>

      <p>
        “向量空间”这个名字不是随口起的。一个空间里，我们应该能“把两样东西合起来”（加法），也能“按比例放大缩小”（数乘），
        并且结果不跑出这个空间；定理 3.1.1 又保证了这些操作与数的运算和谐一致。这些正是把 <M>{String.raw`\mathbb{R}^n`}</M>{' '}
        称为“空间”的理由。
      </p>
      <p>
        <strong>几何直观。</strong>
        <M>{String.raw`\mathbb{R}^1`}</M> 就是一条数轴，<M>{String.raw`\mathbb{R}^2`}</M> 是平面，
        <M>{String.raw`\mathbb{R}^3`}</M> 是三维空间；一般的 <M>{String.raw`\mathbb{R}^n`}</M>{' '}
        可以想成有 <M>n</M> 个坐标刻度的“坐标空间”。空间中的每个向量，对应从原点指向其坐标的一个箭头。
        当 <M>{String.raw`n>3`}</M> 时，我们不再强求画出箭头，而是依靠“坐标 + 运算律”来思考。
      </p>
      <p>
        这里的维数 <M>n</M> 与“一个向量组里有多少个向量”是两件事。例如{' '}
        <M>{String.raw`\mathbb{R}^3`}</M> 中可以有 2 个、3 个或更多个向量；维数说的是<strong>坐标方向的个数</strong>，
        而不是向量的个数。这个区别在学了秩与基以后会更重要，§3.4 会重新解释它。
      </p>

      <Insight title="为什么先学 R^n，而不是更一般的抽象空间">
        <p>
          一般的向量空间可以不是数组，而是多项式、函数或矩阵；它们也有加法和数乘，满足同样的八条运算律。
          本书先以 <M>{String.raw`\mathbb{R}^n`}</M> 为主要对象：它的坐标明确，运算可以逐分量算，
          几何图像又直觉清楚。后面涉及的向量组、秩、基与坐标，都可以在此基础上建立；
          更一般的线性空间理论，会在线性代数的后续课程中展开。
        </p>
      </Insight>

      <h3>四、例题：相等、运算与数据</h3>
      <p>
        下面的五道题对应本节最基本的五种动作：用相等条件求参数、做线性运算、把实际数据写成向量并相加、
        用向量描述位移与中点、判断运算是否有意义并处理零向量的参数条件。
      </p>

      <Example
        label="例 3.1"
        title="由向量相等求参数"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`\boldsymbol{\alpha}=(x+2,\,2y-1,\,5)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}=(4,\,3,\,z+1)^{\mathrm{T}}`}</M>，且{' '}
              <M>{String.raw`\boldsymbol{\alpha}=\boldsymbol{\beta}`}</M>。求 <M>x,y,z</M> 以及{' '}
              <M>{String.raw`x+y+z`}</M>。
            </p>
          </>
        }
        idea={
          <>
            两个向量都是 3 维，同属 <M>{String.raw`\mathbb{R}^3`}</M>，可以比较相等。相等意味着三个对应分量分别相等，
            据此列出三个方程。
          </>
        }
        solution={
          <>
            <p>逐分量对照：</p>
            <Eq>{String.raw`\begin{cases}
x+2=4,\\
2y-1=3,\\
5=z+1.
\end{cases}`}</Eq>
            <p>
              解得 <M>{String.raw`x=2`}</M>，<M>{String.raw`2y=4\Rightarrow y=2`}</M>，
              <M>{String.raw`z=4`}</M>。
            </p>
            <p>
              代回检验：
              <M>{String.raw`\boldsymbol{\alpha}=(4,3,5)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}=(4,3,5)^{\mathrm{T}}`}</M>，确实相等。
              所以 <M>{String.raw`x+y+z=2+2+4=8`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            向量相等是“对应位置”的相等；每个分量给一个方程，解完要代回所有位置检验。
          </>
        }
        pitfall={
          <>
            由 <M>{String.raw`2y-1=3`}</M> 解出 <M>{String.raw`y=1`}</M>（漏掉加 1）；
            由 <M>{String.raw`5=z+1`}</M> 误得 <M>{String.raw`z=5`}</M>；
            只比较前两个分量就收工。
          </>
        }
        method={<>先确认维数相同 → 逐分量列方程 → 解参数 → 代回检验。</>}
      />

      <Example
        label="例 3.2"
        title="向量的线性运算"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`\boldsymbol{\alpha}=(3,-1,0,2)^{\mathrm{T}}`}</M>，
              <M>{String.raw`\boldsymbol{\beta}=(-2,4,1,-1)^{\mathrm{T}}`}</M>，求：
            </p>
            <p>
              （1）<M>{String.raw`2\boldsymbol{\alpha}+3\boldsymbol{\beta}`}</M>；
              （2）<M>{String.raw`3\boldsymbol{\alpha}-2\boldsymbol{\beta}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            都是 4 维向量。先按数乘定义把每个分量乘出来，再按位置相加或相减；减法就是加上负向量。
          </>
        }
        solution={
          <>
            <p>（1）先算数乘：</p>
            <Eq>{String.raw`2\boldsymbol{\alpha}=(6,-2,0,4)^{\mathrm{T}},\qquad
3\boldsymbol{\beta}=(-6,12,3,-3)^{\mathrm{T}}.`}</Eq>
            <p>对应分量相加：</p>
            <Eq>{String.raw`2\boldsymbol{\alpha}+3\boldsymbol{\beta}
=(6-6,\ -2+12,\ 0+3,\ 4-3)^{\mathrm{T}}
=(0,10,3,1)^{\mathrm{T}}.`}</Eq>
            <p>（2）先算数乘，再用减法：</p>
            <Eq>{String.raw`3\boldsymbol{\alpha}=(9,-3,0,6)^{\mathrm{T}},\qquad
2\boldsymbol{\beta}=(-4,8,2,-2)^{\mathrm{T}},`}</Eq>
            <Eq>{String.raw`3\boldsymbol{\alpha}-2\boldsymbol{\beta}
=(9-(-4),\ -3-8,\ 0-2,\ 6-(-2))^{\mathrm{T}}
=(13,-11,-2,8)^{\mathrm{T}}.`}</Eq>
            <p>两个结果都是 4 维向量，代回心算检查：每个分量都按位置做了对应运算。</p>
          </>
        }
        keyPoint={
          <>
            数乘逐分量；加减逐位置。结果维数不变，仍是 <M>{String.raw`\mathbb{R}^4`}</M> 中的向量。
          </>
        }
        pitfall={
          <>
            数乘时只乘第一个分量；减法时忘记给 <M>{String.raw`2\boldsymbol{\beta}`}</M> 的每个分量变号；
            把 4 维向量写成 3 个分量。
          </>
        }
        method={<>先做数乘 → 再逐位置加减 → 检查维数与每个分量的符号。</>}
      />

      <Example
        label="例 3.3"
        title="用向量记录一份配餐的营养"
        tag="建模"
        problem={
          <>
            <p>
              某轻食店有三种套餐，每份所含的营养成分（蛋白质、碳水化合物、脂肪，单位均为克）分别为
            </p>
            <Eq>{String.raw`A=(32,45,12)^{\mathrm{T}},\quad
B=(25,60,8)^{\mathrm{T}},\quad
C=(18,20,16)^{\mathrm{T}}.`}</Eq>
            <p>
              某天售出 <M>A</M> 套餐 15 份、<M>B</M> 套餐 10 份、<M>C</M> 套餐 6 份。用向量表示当天售出的
              三种营养总量，并说明每个分量的实际含义。
            </p>
          </>
        }
        idea={
          <>
            套餐营养向量是 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量。15 份 <M>A</M> 的营养是{' '}
            <M>{String.raw`15A`}</M>；把三种套餐的营养相加，就是逐分量相加。
          </>
        }
        solution={
          <>
            <p>先分别算各套餐的贡献：</p>
            <Eq>{String.raw`15A=(480,675,180)^{\mathrm{T}},\quad
10B=(250,600,80)^{\mathrm{T}},\quad
6C=(108,120,96)^{\mathrm{T}}.`}</Eq>
            <p>再逐分量相加：</p>
            <Eq>{String.raw`15A+10B+6C=(838,1395,356)^{\mathrm{T}}.`}</Eq>
            <p>
              所以当天总营养可记为 <M>{String.raw`(838,1395,356)^{\mathrm{T}}`}</M>：第 1 个分量 838 表示蛋白质共
              838 克，第 2 个分量 1395 表示碳水化合物共 1395 克，第 3 个分量 356 表示脂肪共 356 克。
              向量的位置有含义，不能把不同位置的分量相加“凑成一个数”。
            </p>
          </>
        }
        keyPoint={
          <>
            实际数据向量要先约定每个分量的顺序与单位；同单位、同顺序的贡献才能用数乘与加法合并。
          </>
        }
        pitfall={
          <>
            忘记给每个分量都乘份数；把蛋白质与碳水化合物相加；只写“总营养 3589”而丢掉三个分量各自的意义。
          </>
        }
        method={<>先定义向量与分量顺序 → 份数作为数乘系数 → 逐分量相加 → 说明单位和每个分量的含义。</>}
      />

      <Example
        label="例 3.4"
        title="用向量描述位移与中点"
        tag="几何"
        problem={
          <>
            <p>
              在 <M>{String.raw`\mathbb{R}^3`}</M> 中，已知点{' '}
              <M>{String.raw`A(1,2,3)`}</M>，<M>{String.raw`B(3,-2,5)`}</M>。
            </p>
            <p>
              （1）求位移向量 <M>{String.raw`\overrightarrow{AB}`}</M> 与{' '}
              <M>{String.raw`\overrightarrow{BA}`}</M>；
            </p>
            <p>
              （2）求线段 <M>{String.raw`AB`}</M> 的中点 <M>M</M>，并用向量写出{' '}
              <M>{String.raw`\overrightarrow{AM}`}</M> 与 <M>{String.raw`\overrightarrow{AB}`}</M> 的关系；
            </p>
            <p>
              （3）设 <M>C</M> 满足 <M>{String.raw`\overrightarrow{AC}=2\overrightarrow{AB}`}</M>，求点{' '}
              <M>C</M> 的坐标，并说明 <M>C</M> 在哪里。
            </p>
          </>
        }
        idea={
          <>
            把点的坐标看成从原点出发的向量。位移是“终点坐标拼起点坐标”：{' '}
            <M>{String.raw`\overrightarrow{AB}=B-A`}</M>；中点则是起点加上位移的一半。
          </>
        }
        solution={
          <>
            <p>（1）</p>
            <Eq>{String.raw`\overrightarrow{AB}=B-A=(3-1,\,-2-2,\,5-3)^{\mathrm{T}}=(2,-4,2)^{\mathrm{T}},`}</Eq>
            <Eq>{String.raw`\overrightarrow{BA}=A-B=(-2,4,-2)^{\mathrm{T}}=-\overrightarrow{AB}.`}</Eq>
            <p>
              两个位移互为负向量：从 <M>A</M> 到 <M>B</M> 与从 <M>B</M> 到 <M>A</M> 方向相反、分量对应取反。
            </p>
            <p>（2）中点</p>
            <Eq>{String.raw`M=A+\tfrac12\overrightarrow{AB}
=(1,2,3)^{\mathrm{T}}+\left(1,-2,1\right)^{\mathrm{T}}
=(2,0,4)^{\mathrm{T}}.`}</Eq>
            <p>
              这与“两点坐标求平均”的结果一致：
              <M>{String.raw`\frac{A+B}{2}=\left(2,0,4\right)^{\mathrm{T}}`}</M>。
              并且 <M>{String.raw`\overrightarrow{AM}=\tfrac12\overrightarrow{AB}`}</M>，说明中点正好在从{' '}
              <M>A</M> 到 <M>B</M> 的“半路”上。
            </p>
            <p>（3）</p>
            <Eq>{String.raw`C=A+2\overrightarrow{AB}
=(1,2,3)^{\mathrm{T}}+(4,-8,4)^{\mathrm{T}}
=(5,-6,7)^{\mathrm{T}}.`}</Eq>
            <p>
              因为 <M>{String.raw`\overrightarrow{AC}=2\overrightarrow{AB}`}</M>，点 <M>C</M> 在从{' '}
              <M>A</M> 出发沿 <M>{String.raw`\overrightarrow{AB}`}</M> 方向的射线上，距离是{' '}
              <M>{String.raw`AB`}</M> 的两倍，即 <M>B</M> 位于 <M>A</M> 与 <M>C</M> 的正中间。
            </p>
          </>
        }
        keyPoint={
          <>
            位移 = 终点 − 起点；负向量对应反向位移；点 <M>M</M> 满足{' '}
            <M>{String.raw`\overrightarrow{AM}=t\overrightarrow{AB}`}</M> 时，坐标就是{' '}
            <M>{String.raw`A+t\overrightarrow{AB}`}</M>，中点取 <M>{String.raw`t=1/2`}</M>。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`\overrightarrow{AB}`}</M> 写成 <M>{String.raw`A-B`}</M>（方向反了）；
            把点的坐标与位移向量混为一谈；求中点时忘记给坐标除以 2。
          </>
        }
        method={<>先写位移 = 终点 − 起点 → 数乘表示“走了多少倍” → 起点 + 位移得到新点。</>}
      />

      <Example
        label="例 3.5"
        title="运算是否有意义，以及零向量的参数条件"
        tag="概念"
        problem={
          <>
            <p>（1）判断下列各式是否有意义；若有意义，求出结果并指出结果所在的空间：</p>
            <p>
              （i）<M>{String.raw`(2,-1,0)^{\mathrm{T}}+(1,3,4)^{\mathrm{T}}`}</M>；
              （ii）<M>{String.raw`(2,-1)^{\mathrm{T}}+(1,3,4)^{\mathrm{T}}`}</M>；
              （iii）<M>{String.raw`3(1,0,-2,1)^{\mathrm{T}}-(0,1,-3,2)^{\mathrm{T}}`}</M>；
              （iv）<M>{String.raw`0\cdot(1,2,3)^{\mathrm{T}}`}</M>。
            </p>
            <p>
              （2）已知 <M>{String.raw`\boldsymbol{\gamma}=(a-2,\,a^2-4,\,3a-6)^{\mathrm{T}}`}</M> 是{' '}
              <M>{String.raw`\mathbb{R}^3`}</M> 的零向量，求 <M>a</M>。
            </p>
          </>
        }
        idea={
          <>
            加减之前先核对维数；数乘对任何向量都可以做。零向量要求三个分量同时为 0，因此要把三个条件联立起来。
          </>
        }
        solution={
          <>
            <p>
              （1）（i）两个都是 3 维向量，可以相加：
              <M>{String.raw`(2+1,\,-1+3,\,0+4)^{\mathrm{T}}=(3,2,4)^{\mathrm{T}}\in\mathbb{R}^3`}</M>。
            </p>
            <p>
              （ii）第一个是 2 维，第二个是 3 维，维数不同，不能相加，所以这个式子没有意义。
            </p>
            <p>
              （iii）先算数乘再相减：
              <M>{String.raw`3(1,0,-2,1)^{\mathrm{T}}=(3,0,-6,3)^{\mathrm{T}}`}</M>，所以
              <M>{String.raw`(3,0,-6,3)^{\mathrm{T}}-(0,1,-3,2)^{\mathrm{T}}=(3,-1,-3,1)^{\mathrm{T}}\in\mathbb{R}^4`}</M>。
            </p>
            <p>
              （iv）数乘有意义，结果为 3 维零向量：
              <M>{String.raw`0\cdot(1,2,3)^{\mathrm{T}}=(0,0,0)^{\mathrm{T}}`}</M>。它属于{' '}
              <M>{String.raw`\mathbb{R}^3`}</M>，不是数 0。
            </p>
            <p>（2）零向量的三个分量必须同时为 0：</p>
            <Eq>{String.raw`\begin{cases}
a-2=0,\\
a^2-4=0,\\
3a-6=0.
\end{cases}`}</Eq>
            <p>
              由第 1 式得 <M>{String.raw`a=2`}</M>；第 2 式给 <M>{String.raw`a=2`}</M> 或{' '}
              <M>{String.raw`a=-2`}</M>；第 3 式给 <M>{String.raw`a=2`}</M>。三个条件要同时成立，所以只能取{' '}
              <M>{String.raw`a=2`}</M>。检验：此时{' '}
              <M>{String.raw`\boldsymbol{\gamma}=(0,0,0)^{\mathrm{T}}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            有意义的运算必须维数一致；零向量 = 每个分量都是 0，参数要满足所有分量方程的交集。
          </>
        }
        pitfall={
          <>
            把 2 维与 3 维向量相加；由 <M>{String.raw`a^2-4=0`}</M> 就直接取 <M>{String.raw`a=-2`}</M>{' '}
            （不满足另外两个方程）；把零向量写成数 0。
          </>
        }
        method={<>先看各向量维数 → 再逐分量运算 → 遇到零向量就令每个分量等于 0，联立取交集。</>}
      />

      <ExamNote title="R^n 题目的四个检查点">
        <p>
          <strong>1. 先对维数。</strong>只有同一 <M>{String.raw`\mathbb{R}^n`}</M> 中的向量才能相加减；
          结果仍在同一空间。数乘不改变维数。看到“两个向量相加”先看分量个数是否一致，这是白送的分。
        </p>
        <p>
          <strong>2. 相等就是逐位置相等。</strong>含参数时，同维数 + 每个对应分量相等；解出参数后代回所有位置，
          多余位置用来检验。不同维数的向量直接判“不相等”。
        </p>
        <p>
          <strong>3. 写清楚“这个向量在哪个空间”。</strong>零向量、负向量都依赖维数；
          <M>{String.raw`0\cdot\boldsymbol{\alpha}`}</M> 是零向量而不是数 0；
          数乘 <M>k</M> 要乘遍每个分量。答题时把“属于 <M>{String.raw`\mathbb{R}^n`}</M>”写在结果旁边，
          可以避免很多下标与维数错误。
        </p>
        <p>
          <strong>4. 数据题先约定分量顺序与单位。</strong>向量相加、数乘都有实际含义（总量、倍数）；
          最后回答时要把每个分量的实际意义说出来。几何题则把“位移 = 终点 − 起点”“中点 = 起点 + 一半位移”作为固定套路。
        </p>
      </ExamNote>

      <Pitfall title="本节最容易丢分的三件事">
        <ul>
          <li>
            <strong>维数不齐就硬算。</strong>
            <M>{String.raw`\mathbb{R}^2`}</M> 的向量不能与 <M>{String.raw`\mathbb{R}^3`}</M>{' '}
            的向量相加，也不能通过“补 0”变成同一个向量再比较相等。
          </li>
          <li>
            <strong>把向量的“位置”丢掉。</strong>
            <M>{String.raw`(1,2)\ne(2,1)`}</M>；相等是逐分量相等，不是“元素集合相同”，也不是“分量之和相同”。
          </li>
          <li>
            <strong>零向量与数 0 混写。</strong>零向量有维数（如 <M>{String.raw`\boldsymbol{0}_3=(0,0,0)^{\mathrm{T}}`}</M>）；
            数乘 0 或零向量都要写清结果仍是向量，并注意每个分量。
          </li>
        </ul>
      </Pitfall>

      <Connection label="知识连接">
        <p>
          下一节 §3.2 会把“数乘”与“加法”组合起来用：取若干实数 <M>{String.raw`k_1,\ldots,k_m`}</M>，
          作 <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m`}</M>，这就是<strong>线性组合</strong>。
          “一个向量能否由一组向量线性表示”将在那里正式定义，并引出向量组等价与线性相关、线性无关。
          本节练熟的逐分量运算，是那些判断与计算的基础。
        </p>
        <p>
          再往后，§3.3 的秩会回答“一组向量里最多有多少个互不冗余的向量”，§3.4 的基与坐标会说明“用最少的向量撑起一个空间”；
          而 §3.2.4 还会给向量加上长度与夹角（内积），让二维、三维的几何直觉延伸到 <M>n</M> 维。
          第 2 章里“<M>n\times 1</M> 矩阵”与本节“<M>n</M> 维列向量”是同一个对象；列向量的线性运算，正是矩阵与向量相乘的运算基础。
        </p>
      </Connection>

      <KeyTakeaway
        points={[
          <>
            <M>n</M> 维向量是 <M>n</M> 个<strong>有顺序</strong>的实数组成的整体，不是 <M>n</M> 个互不相关的数；
            分量位置、维数和所在空间都是它身份的一部分。记 <M>{String.raw`\boldsymbol{\alpha}\in\mathbb{R}^n`}</M>。
          </>,
          <>
            向量相等 = 同维数 + 对应分量全部相等；零向量与负向量都按维数定义，零向量不是数 0。
          </>,
          <>
            加法、减法、数乘都逐分量进行；加减要求同维数，数乘不改变维数。服从交换律、结合律、分配律等八条运算律。
          </>,
          <>
            几何上，加法是平行四边形法则，数乘是沿直线伸缩；<M>{String.raw`\mathbb{R}^n`}</M> 在加法与数乘下封闭，
            满足八条运算律，称为 <M>n</M> 维向量空间。
          </>,
          <>
            实际数据写成向量时，先约定分量顺序与单位；位移 = 终点 − 起点；参数题先列对应分量相等，再解并检验。
          </>,
          <>
            下一节把数乘与加法组合起来，研究“线性组合”与“线性表示”。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §3.1"
        title="五个小问题，检查 n 维向量与线性运算"
        intro={<>先独立完成，再提交；解析会给出关键步骤与易错点。</>}
        questions={questions}
      />
    </>
  );
}
