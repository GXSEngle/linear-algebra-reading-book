import { CoordinateGridFigure } from '@/components/figures/ch3-s4-coordinate-grid';
import { BasisCoordinatesLab } from '@/components/interactive/BasisCoordinatesLab';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
  BigQuestion,
  Connection,
  Corollary,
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
/*  随堂检验 · §3.4                                                    */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch3-s4-q1',
    type: 'single',
    layer: 'L1',
    tag: '子空间判定',
    prompt: (
      <>
        下列集合中，是 <M>{String.raw`\mathbb{R}^3`}</M> 的子空间的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`W_1=\{(x,y,z)\mid x-2y+z=0\}`}</M>
      </>,
      <>
        <M>{String.raw`W_2=\{(x,y,z)\mid x-2y+z=1\}`}</M>
      </>,
      <>
        <M>{String.raw`W_3=\{(x,y,z)\mid x^2+y^2=z^2\}`}</M>
      </>,
      <>
        <M>{String.raw`W_4=\{(x,y,z)\mid xyz=0\}`}</M>
      </>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          <M>W_1</M> 是过原点的平面，含零向量，且“<M>{String.raw`x-2y+z=0`}</M>”是齐次线性条件：两个满足条件的向量相加、数乘后仍满足，所以是子空间。
        </p>
        <p>
          <M>W_2</M> 不含零向量（零向量代入得 <M>0=1</M>，不成立），不是子空间。<M>W_3</M> 是圆锥面，对加法不封闭：取
          <M>{String.raw`(1,0,1)\in W_3`}</M>、<M>{String.raw`(0,1,1)\in W_3`}</M>，但它们的和 <M>{String.raw`(1,1,2)\notin W_3`}</M>（因为 <M>1+1\ne4</M>）。
          <M>W_4</M> 是三个坐标平面的并，也含零向量，但对加法不封闭：<M>{String.raw`(1,0,1)`}</M> 与 <M>{String.raw`(0,1,1)`}</M> 都在 <M>W_4</M> 中，其和 <M>{String.raw`(1,1,2)`}</M> 的坐标乘积为 <M>2\ne0</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        只看到“含零向量”就判定是子空间；<M>W_4</M> 也含零向量却不封闭。判断子空间必须同时检查对加法、数乘封闭。
      </>
    ),
  },
  {
    id: 'ch3-s4-q2',
    type: 'single',
    layer: 'L1',
    tag: '基的判定',
    prompt: (
      <>
        在 <M>{String.raw`\mathbb{R}^3`}</M> 中，下列向量组是 <M>{String.raw`\mathbb{R}^3`}</M> 的一组基的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`\{(1,0,0),(0,1,0)\}`}</M>
      </>,
      <>
        <M>{String.raw`\{(1,0,0),(0,1,0),(1,1,0)\}`}</M>
      </>,
      <>
        <M>{String.raw`\{(1,0,0),(1,1,0),(1,1,1)\}`}</M>
      </>,
      <>
        <M>{String.raw`\{(1,1,0),(2,2,0),(0,0,1)\}`}</M>
      </>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>
          三个向量要成为 <M>{String.raw`\mathbb{R}^3`}</M> 的基，必须线性无关（于是自动生成 <M>{String.raw`\mathbb{R}^3`}</M>）。
          A 只有两个向量，最多生成一个平面；B 中 <M>(1,1,0)=(1,0,0)+(0,1,0)</M>，线性相关；D 中前两个向量成比例，线性相关。
        </p>
        <p>
          C 中三个向量以它们为列构成的矩阵是上三角矩阵，行列式为 <M>1\ne0</M>，所以线性无关，构成 <M>{String.raw`\mathbb{R}^3`}</M> 的基。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“线性无关”与“基”画等号：在 <M>{String.raw`\mathbb{R}^3`}</M> 中两个无关向量只张成平面；在 <M>{String.raw`\mathbb{R}^3`}</M> 中恰好有三个向量时，无关才等价于基。
      </>
    ),
  },
  {
    id: 'ch3-s4-q3',
    type: 'numeric',
    layer: 'L2',
    tag: '生成子空间的维数',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(1,0,1)^{\mathrm T}`}</M>、<M>{String.raw`\alpha_2=(0,1,1)^{\mathrm T}`}</M>、
        <M>{String.raw`\alpha_3=(1,1,2)^{\mathrm T}`}</M>，则子空间 <M>{String.raw`L(\alpha_1,\alpha_2,\alpha_3)`}</M> 的维数为（　）。
      </>
    ),
    prefix: <M>{String.raw`\dim L(\alpha_1,\alpha_2,\alpha_3)=`}</M>,
    answer: 2,
    explanation: (
      <>
        <p>
          注意 <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>，所以第三个向量是多余的；而 <M>\alpha_1,\alpha_2</M> 显然不成比例，线性无关。
          于是 <M>{String.raw`L(\alpha_1,\alpha_2,\alpha_3)=L(\alpha_1,\alpha_2)`}</M>，它的一组基是 <M>\alpha_1,\alpha_2</M>，维数为 <M>2</M>。
        </p>
        <p>
          用秩的语言：以 α 为列构成矩阵，行最简形有两个主元列，故 <M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3)=2`}</M>，从而 <M>{String.raw`\dim L(\alpha_1,\alpha_2,\alpha_3)=2`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        直接把“向量个数 <M>3</M>”当作维数；生成组有冗余时，维数等于向量组的秩，而不是向量的个数。
      </>
    ),
  },
  {
    id: 'ch3-s4-q4',
    type: 'matrix',
    layer: 'L3',
    tag: '非标准基坐标',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(1,0,2)^{\mathrm T}`}</M>、<M>{String.raw`\alpha_2=(0,1,1)^{\mathrm T}`}</M>、
        <M>{String.raw`\alpha_3=(1,2,0)^{\mathrm T}`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 的一组基，向量 <M>{String.raw`\beta=(5,5,3)^{\mathrm T}`}</M>。
        求 <M>\beta</M> 在这组基下的坐标向量。
      </>
    ),
    rows: 3,
    cols: 1,
    prefix: <M>{String.raw`[\beta]_B=`}</M>,
    answer: [[2], [-1], [3]],
    explanation: (
      <>
        <p>
          设 <M>{String.raw`\beta=c_1\alpha_1+c_2\alpha_2+c_3\alpha_3`}</M>。以 α 为列写出增广矩阵并作初等行变换：
        </p>
        <Eq>{String.raw`\left(\begin{array}{ccc|c}1&0&1&5\\0&1&2&5\\2&1&0&3\end{array}\right)\sim\left(\begin{array}{ccc|c}1&0&0&2\\0&1&0&-1\\0&0&1&3\end{array}\right).`}</Eq>
        <p>
          所以坐标为 <M>{String.raw`(2,-1,3)^{\mathrm T}`}</M>。代回验证：
          <M>{String.raw`2\alpha_1-\alpha_2+3\alpha_3=(2,0,4)-(0,1,1)+(3,6,0)=(5,5,3)`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        把 <M>\beta</M> 的分量 <M>(5,5,3)</M> 直接当作坐标；只有在标准基下坐标才等于分量。解出的系数顺序必须与基向量的排列顺序一致。
      </>
    ),
  },
  {
    id: 'ch3-s4-q5',
    type: 'multiple',
    layer: 'L4',
    tag: '基与坐标概念',
    prompt: (
      <>
        下列关于基、维数与坐标的说法中，正确的有（　）。
      </>
    ),
    options: [
      <>
        若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关，则它们是 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M> 的一组基。
      </>,
      <>
        <M>{String.raw`\mathbb{R}^n`}</M> 中任意 <M>n</M> 个线性无关的向量都是 <M>{String.raw`\mathbb{R}^n`}</M> 的一组基。
      </>,
      <>
        同一向量空间的不同基所含向量的个数可以不同。
      </>,
      <>
        若 <M>\beta</M> 在基 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 下的坐标为 <M>{String.raw`(c_1,\ldots,c_m)^{\mathrm T}`}</M>，则 <M>\beta</M> 的第 <M>i</M> 个分量就是 <M>c_i</M>。
      </>,
      <>
        若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 是 <M>V</M> 的正交基，则 <M>\beta\in V</M> 的坐标为
        <M>{String.raw`\left(\dfrac{\beta\cdot\alpha_1}{\alpha_1\cdot\alpha_1},\ldots,\dfrac{\beta\cdot\alpha_m}{\alpha_m\cdot\alpha_m}\right)^{\mathrm T}`}</M>。
      </>,
    ],
    correct: [0, 1, 4],
    explanation: (
      <>
        <p>
          A 正确：线性无关，并且它们张成的空间按定义就是 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M>。B 正确：由定理 3.4.3，<M>{String.raw`\mathbb{R}^n`}</M> 中 <M>n</M> 个线性无关向量自动生成 <M>{String.raw`\mathbb{R}^n`}</M>。
        </p>
        <p>
          C 错误：基不唯一，但基所含向量的个数唯一，这就是维数（定理 3.4.2）。D 错误：只有标准基下坐标才等于分量；一般基下的坐标是线性表示系数。E 正确：这就是正交基坐标公式（定理 3.4.6）。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“线性无关”直接当作“基”（忽略生成）；把标准基下“坐标 = 分量”误推广到任意基；正交基公式的分母写成 <M>\lVert\alpha_i\rVert</M> 或 <M>\alpha_i\cdot\beta</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 4                                                          */
/* ------------------------------------------------------------------ */

export function Section4() {
  return (
    <>
      <BigQuestion>
        在 <M>{String.raw`\mathbb{R}^2`}</M> 中，两个不共线的向量就能“撑起”整个平面；在 <M>{String.raw`\mathbb{R}^3`}</M> 中，三个不共面的向量就能“撑起”整个空间。
        这里的“撑起”到底是什么意思？如果换一组向量来撑，同一个向量为什么会有不同的“地址”？
      </BigQuestion>

      <p className="lead">
        §3.2 和 §3.3 关心的是“一组向量内部有没有多余的”；本节把视角抬高：先问一个空间<strong>最少需要几个向量</strong>来生成（基、维数），再问一个向量相对于一组基怎样读出<strong>坐标</strong>。
        线性表示、极大无关组、秩、正交，都会在这里汇合。
      </p>

      <p>
        先看一个熟悉的画面。在 <M>{String.raw`\mathbb{R}^2`}</M> 中取两个不共线向量 <M>{String.raw`\alpha_1,\alpha_2`}</M>，它们的全体线性组合
        <M>{String.raw`k_1\alpha_1+k_2\alpha_2`}</M> 正好铺满整个平面，而且每个点的表示系数是唯一的：若
        <M>{String.raw`k_1\alpha_1+k_2\alpha_2=l_1\alpha_1+l_2\alpha_2`}</M>，相减得
        <M>{String.raw`(k_1-l_1)\alpha_1+(k_2-l_2)\alpha_2=0`}</M>，由不共线立刻得到 <M>{String.raw`k_1=l_1`}</M>、<M>{String.raw`k_2=l_2`}</M>。这两个向量就像平面的一套“斜坐标轴”，系数就是坐标。
        若只取一个非零向量，它只能生成一条过原点的直线；若取三个向量，其中必有一个是多余的。<M>{String.raw`\mathbb{R}^3`}</M> 中三个不共面的向量同理。下面把这些直觉变成严格的定义。
      </p>

      <h3>一、向量空间与子空间</h3>

      <p>
        什么样的集合才配得上“空间”二字？至少应保证：集合中的向量相加、数乘之后，结果还在集合里；否则谈“线性组合”时结果就会跑到集合外。
        在 <M>{String.raw`\mathbb{R}^n`}</M> 内，我们只额外检查这种<strong>封闭性</strong>；加法、数乘的运算律已经由 <M>{String.raw`\mathbb{R}^n`}</M> 自动继承。
      </p>

      <Definition label="定义 3.4.1" title="子空间">
        <p>
          设 <M>V</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的一个非空子集。如果对任意 <M>{String.raw`\alpha,\beta\in V`}</M> 与任意 <M>{String.raw`k\in\mathbb{R}`}</M>，都有
        </p>
        <Eq>{String.raw`\alpha+\beta\in V,\qquad k\alpha\in V,`}</Eq>
        <p>
          则称 <M>V</M> 为 <M>{String.raw`\mathbb{R}^n`}</M> 的一个<strong>子空间</strong>。这两条条件合称为<strong>对加法与数乘封闭</strong>。
        </p>
      </Definition>

      <p>
        由于 <M>V</M> 非空，取 <M>{String.raw`\alpha\in V`}</M>，则 <M>{String.raw`0=0\cdot\alpha\in V`}</M>，所以每个子空间都含零向量。几何上，<M>{String.raw`\mathbb{R}^2`}</M> 的子空间只有
        <M>{String.raw`\{0\}`}</M>、过原点的直线和 <M>{String.raw`\mathbb{R}^2`}</M> 本身；<M>{String.raw`\mathbb{R}^3`}</M> 的子空间有 <M>{String.raw`\{0\}`}</M>、过原点的直线、过原点的平面和 <M>{String.raw`\mathbb{R}^3`}</M> 本身。
        不过原点的直线或平面不是子空间；含零向量也不充分，例如
        <M>{String.raw`W=\{(x,y)\mid xy=0\}`}</M> 含零向量，但 <M>{String.raw`(1,0)+(0,1)=(1,1)\notin W`}</M>，它对加法不封闭。
      </p>

      <Definition label="定义 3.4.2" title="由向量组生成的子空间">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m\in\mathbb{R}^n`}</M>。集合
        </p>
        <Eq>{String.raw`L(\alpha_1,\ldots,\alpha_m)=\{\,k_1\alpha_1+\cdots+k_m\alpha_m\mid k_1,\ldots,k_m\in\mathbb{R}\,\}`}</Eq>
        <p>
          称为由向量组 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> <strong>生成的子空间</strong>（也简称<strong>张成空间</strong>），其中 <M>{String.raw`k_1\alpha_1+\cdots+k_m\alpha_m`}</M> 是任意线性组合。
        </p>
        <p>
          当 <M>m=1</M> 且 <M>{String.raw`\alpha\ne0`}</M> 时，<M>{String.raw`L(\alpha)=\{k\alpha\mid k\in\mathbb{R}\}`}</M> 是过原点的直线；当 <M>{String.raw`\alpha=0`}</M> 时，<M>{String.raw`L(0)=\{0\}`}</M>。
        </p>
      </Definition>

      <p>
        在 <M>{String.raw`\mathbb{R}^2`}</M> 中，两个不共线向量 <M>{String.raw`\alpha,\beta`}</M> 生成的 <M>{String.raw`L(\alpha,\beta)`}</M> 是整个平面，共线时仍是一条直线。在 <M>{String.raw`\mathbb{R}^3`}</M> 中，两个不共线向量生成过原点的平面，三个不共面向量生成整个 <M>{String.raw`\mathbb{R}^3`}</M>。这正对应“用几个向量去撑起空间”的直觉。
      </p>

      <Theorem label="定理 3.4.1" title="生成子空间是包含该向量组的最小子空间">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m\in\mathbb{R}^n`}</M>，则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的子空间；
          </li>
          <li>
            每个 <M>{String.raw`\alpha_i`}</M> 都属于 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M>；
          </li>
          <li>
            若 <M>W</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的子空间且 <M>{String.raw`\alpha_i\in W`}</M>（<M>{String.raw`i=1,\ldots,m`}</M>），则 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)\subseteq W`}</M>。
          </li>
        </ol>
        <p>
          因此，<M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M> 是包含 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 的<strong>最小</strong>子空间。
        </p>
        <p>
          <strong>证明：</strong>（1）<M>{String.raw`0=0\alpha_1+\cdots+0\alpha_m\in L`}</M>，所以 <M>L</M> 非空。若
          <M>{String.raw`\alpha=\sum_{i=1}^m k_i\alpha_i`}</M>、<M>{String.raw`\beta=\sum_{i=1}^m l_i\alpha_i`}</M>，则
        </p>
        <Eq>{String.raw`\alpha+\beta=\sum_{i=1}^m(k_i+l_i)\alpha_i\in L,\qquad t\alpha=\sum_{i=1}^m(tk_i)\alpha_i\in L,`}</Eq>
        <p>
          其中 <M>{String.raw`t\in\mathbb{R}`}</M>，所以 <M>L</M> 对加法与数乘封闭，是子空间。
        </p>
        <p>
          （2）<M>{String.raw`\alpha_i=1\cdot\alpha_i+\sum_{j\ne i}0\cdot\alpha_j\in L`}</M>。
        </p>
        <p>
          （3）若 <M>W</M> 是子空间且含每个 <M>{String.raw`\alpha_i`}</M>，则对数乘封闭给出 <M>{String.raw`k_i\alpha_i\in W`}</M>；再反复用对加法封闭，得
          <M>{String.raw`\sum_{i=1}^m k_i\alpha_i\in W`}</M>。所以 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)\subseteq W`}</M>。
        </p>
      </Theorem>

      <h3>二、基与维数</h3>

      <p>
        现在给定子空间 <M>V</M>，问：至少需要多少个向量才能生成它？如果一组向量能生成 <M>V</M> 却有冗余，删去多余的之后，剩下的就是“最少”的生成组；这样的组不能再删，因此线性无关。反过来，<M>V</M> 中线性无关的生成组，就是 <M>V</M> 的一组<strong>基</strong>；基中向量的个数，就是 <M>V</M> 的<strong>维数</strong>。
      </p>

      <Definition label="定义 3.4.3" title="基">
        <p>
          设 <M>V</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的子空间，<M>{String.raw`\alpha_1,\ldots,\alpha_m\in V`}</M>。如果
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关；
          </li>
          <li>
            <M>{String.raw`V=L(\alpha_1,\ldots,\alpha_m)`}</M>（它们生成 <M>V</M>），
          </li>
        </ol>
        <p>
          则称 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 为 <M>V</M> 的一组<strong>基</strong>。
        </p>
        <p>
          只生成不无关（有冗余）的组不是基；只无关不生成（撑不满 <M>V</M>）的组也不是基。规定零子空间 <M>{String.raw`\{0\}`}</M> 的基为空组。
        </p>
      </Definition>

      <Definition label="定义 3.4.4" title="维数">
        <p>
          如果子空间 <M>V</M> 有一组基含 <M>m</M> 个向量，就称 <M>m</M> 为 <M>V</M> 的<strong>维数</strong>，记作
          <M>{String.raw`\dim V=m`}</M>；规定 <M>{String.raw`\dim\{0\}=0`}</M>。若 <M>V</M> 不能由有限个向量生成，则称 <M>V</M> 是无限维的。
          本课程只讨论有限维情形；下面会看到，<M>{String.raw`\mathbb{R}^n`}</M> 的子空间都有有限基，且维数不超过 <M>n</M>。
        </p>
      </Definition>

      <p>
        上面的定义暂时假定：基中向量的个数不会因为换了一组基而改变。这是真的，但需要证明。
      </p>

      <Theorem label="定理 3.4.2" title="基不唯一，但基所含向量的个数唯一">
        <p>
          设 <M>V</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的子空间，<M>{String.raw`(\alpha_1,\ldots,\alpha_m)`}</M> 与 <M>{String.raw`(\beta_1,\ldots,\beta_s)`}</M> 是 <M>V</M> 的两组基，则 <M>m=s</M>。因此 <M>{String.raw`\dim V`}</M> 与基的选取无关。
        </p>
        <p>
          <strong>证明：</strong>当 <M>{String.raw`V=\{0\}`}</M> 时两组基都是空组，结论显然。以下设 <M>{String.raw`V\ne\{0\}`}</M>。
          因为每个 <M>{String.raw`\beta_j\in V=L(\alpha_1,\ldots,\alpha_m)`}</M>，所以 <M>{String.raw`\beta_1,\ldots,\beta_s`}</M> 可由 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性表示。
          又 <M>{String.raw`\beta_1,\ldots,\beta_s`}</M> 线性无关，其秩为 <M>s</M>；由 §3.3 的秩性质（可由另一组线性表示的向量组，其秩不超过另一组的秩），得 <M>s\le m</M>。
          交换两组基的地位，同理得 <M>m\le s</M>。所以 <M>m=s</M>。
        </p>
        <p>
          基当然不唯一：例如 <M>{String.raw`\mathbb{R}^2`}</M> 中 <M>{String.raw`e_1,e_2`}</M> 与 <M>{String.raw`(1,1)^{\mathrm T},(1,-1)^{\mathrm T}`}</M> 都是基；<M>{String.raw`\mathbb{R}^3`}</M> 中
          <M>{String.raw`(1,0,0)^{\mathrm T},(1,1,0)^{\mathrm T},(1,1,1)^{\mathrm T}`}</M> 也是一组基。基可以换，但所含向量的个数不变。
        </p>
      </Theorem>

      <Insight title="不引用秩，也能直接证明“个数相同”">
        <p>
          设 <M>{String.raw`\beta_j=\sum_{i=1}^m a_{ij}\alpha_i`}</M>（<M>{String.raw`j=1,\ldots,s`}</M>）。若 <M>s&gt;m</M>，把系数排成 <M>{String.raw`m\times s`}</M> 矩阵 <M>{String.raw`(a_{ij})`}</M>，它的 <M>s</M> 个列向量是 <M>{String.raw`m`}</M> 维向量；由 §3.2.3，<M>s&gt;m</M> 时它们线性相关，即存在不全为零的 <M>{String.raw`c_1,\ldots,c_s`}</M> 使
          <M>{String.raw`\sum_{j=1}^s a_{ij}c_j=0`}</M>（<M>{String.raw`i=1,\ldots,m`}</M>）。
        </p>
        <p>
          于是
        </p>
        <Eq>{String.raw`\sum_{j=1}^s c_j\beta_j=\sum_{i=1}^m\left(\sum_{j=1}^s a_{ij}c_j\right)\alpha_i=0,`}</Eq>
        <p>
          且系数 <M>{String.raw`c_j`}</M> 不全为零，这与 <M>{String.raw`\beta_1,\ldots,\beta_s`}</M> 线性无关矛盾。所以 <M>s\le m</M>；交换两组得 <M>m\le s</M>。
        </p>
      </Insight>

      <Theorem label="定理 3.4.3" title="Rⁿ 的标准基与维数上界">
        <p>
          设 <M>{String.raw`e_1=(1,0,\ldots,0)^{\mathrm T}`}</M>、<M>{String.raw`e_2=(0,1,0,\ldots,0)^{\mathrm T}`}</M>、<M>\ldots</M>、
          <M>{String.raw`e_n=(0,\ldots,0,1)^{\mathrm T}`}</M>。则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`e_1,\ldots,e_n`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的一组基，称为<strong>标准基</strong>，且 <M>{String.raw`\dim\mathbb{R}^n=n`}</M>；
          </li>
          <li>
            <M>{String.raw`\mathbb{R}^n`}</M> 中任意线性无关组至多含 <M>n</M> 个向量；<M>{String.raw`\mathbb{R}^n`}</M> 的任意子空间 <M>V</M> 满足 <M>{String.raw`\dim V\le n`}</M>；
          </li>
          <li>
            <M>{String.raw`\mathbb{R}^n`}</M> 中任意 <M>n</M> 个线性无关的向量都是 <M>{String.raw`\mathbb{R}^n`}</M> 的一组基。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>（1）若 <M>{String.raw`\sum_{i=1}^n c_ie_i=0`}</M>，比较第 <M>i</M> 个分量得 <M>{String.raw`c_i=0`}</M>，所以 <M>{String.raw`e_1,\ldots,e_n`}</M> 线性无关；
          又任意 <M>{String.raw`\alpha=(a_1,\ldots,a_n)^{\mathrm T}=\sum_{i=1}^n a_ie_i`}</M>，它们生成 <M>{String.raw`\mathbb{R}^n`}</M>。故它们是基，<M>{String.raw`\dim\mathbb{R}^n=n`}</M>。
        </p>
        <p>
          （2）由 §3.2.3，<M>n+1</M> 个 <M>n</M> 维向量必线性相关，所以 <M>{String.raw`\mathbb{R}^n`}</M> 中的线性无关组至多有 <M>n</M> 个向量。
          对 <M>V</M> 取一个极大线性无关组 <M>{String.raw`\alpha_1,\ldots,\alpha_r`}</M>（因 <M>{String.raw`V\subseteq\mathbb{R}^n`}</M>，有 <M>r\le n</M>）；若它不生成 <M>V</M>，则存在 <M>{String.raw`\beta\in V`}</M> 不在 <M>{String.raw`L(\alpha_1,\ldots,\alpha_r)`}</M> 中，
          此时 <M>{String.raw`\alpha_1,\ldots,\alpha_r,\beta`}</M> 仍线性无关（否则 <M>\beta</M> 可由 <M>{String.raw`\alpha_1,\ldots,\alpha_r`}</M> 表示），与极大性矛盾。
          所以它生成 <M>V</M>，是 <M>V</M> 的基，从而 <M>{String.raw`\dim V=r\le n`}</M>，并且 <M>V</M> 有有限基。
        </p>
        <p>
          （3）设 <M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M> 线性无关。对任意 <M>{String.raw`\beta\in\mathbb{R}^n`}</M>，由 §3.2.3，<M>n+1</M> 个向量 <M>{String.raw`\alpha_1,\ldots,\alpha_n,\beta`}</M> 线性相关。
          其线性关系 <M>{String.raw`c_1\alpha_1+\cdots+c_n\alpha_n+t\beta=0`}</M> 中，<M>t</M> 不能为 <M>0</M>（否则 <M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M> 线性相关），故 <M>\beta</M> 可由 <M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M> 表示。
          所以 <M>{String.raw`L(\alpha_1,\ldots,\alpha_n)=\mathbb{R}^n`}</M>，它们构成 <M>{String.raw`\mathbb{R}^n`}</M> 的基。
        </p>
      </Theorem>

      <Corollary label="推论 3.4.1" title="基的扩充与生成组中的基">
        <p>
          设 <M>V</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的子空间，则：
        </p>
        <ol className="steps">
          <li>
            <M>V</M> 中任意线性无关组都可以扩充为 <M>V</M> 的一组基；
          </li>
          <li>
            <M>V</M> 的任意生成组都包含 <M>V</M> 的一组基。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>（1）从给定的线性无关组出发，只要它还不生成 <M>V</M>，就添入一个不在其张成空间中的 <M>V</M> 中向量；每次添入后新的向量组仍线性无关。由定理 3.4.3（2），<M>V</M> 中线性无关组至多含 <M>n</M> 个向量，所以这一过程必在有限步后停止。停止时得到一个生成 <M>V</M> 的线性无关组，即 <M>V</M> 的基。
        </p>
        <p>
          （2）设 <M>G</M> 是 <M>V</M> 的生成组。取 <M>G</M> 的一个极大线性无关子组 <M>I</M>；由 §3.3.1，<M>I</M> 与 <M>G</M> 等价，因此 <M>I</M> 也生成 <M>V</M>。又 <M>I</M> 线性无关，所以 <M>I</M> 是 <M>V</M> 的一组基。
        </p>
      </Corollary>

      <Insight title="扩容与换人：基的两个动作">
        <p>
          <strong>扩容：</strong>在子空间里，一个线性无关组只要还没撑满空间，就可以继续添向量，直到成为一组基；<M>{String.raw`\mathbb{R}^n`}</M> 中最多添到 <M>n</M> 个。
        </p>
        <p>
          <strong>换人：</strong>若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 是 <M>V</M> 的一组基，且
          <M>{String.raw`\beta=c_1\alpha_1+\cdots+c_m\alpha_m`}</M> 中 <M>{String.raw`c_i\ne0`}</M>，那么把 <M>{String.raw`\alpha_i`}</M> 换成 <M>\beta</M> 后，剩下的 <M>{String.raw`m`}</M> 个向量仍是一组基。
        </p>
        <p>
          理由：由 <M>\beta</M> 的表示式可以解出 <M>{String.raw`\alpha_i=\frac1{c_i}(\beta-\sum_{j\ne i}c_j\alpha_j)`}</M>，所以新组能生成原来的每个 <M>{String.raw`\alpha_j`}</M>，从而生成 <M>V</M>。
          再设 <M>{String.raw`d\beta+\sum_{j\ne i}d_j\alpha_j=0`}</M>，把 <M>\beta</M> 的表示式代入，比较 <M>{String.raw`\alpha_i`}</M> 的系数得 <M>{String.raw`dc_i=0`}</M>，故 <M>d=0</M>；再由原组无关得 <M>{String.raw`d_j=0`}</M>。所以新组线性无关。
        </p>
      </Insight>

      <Theorem label="定理 3.4.4" title="生成子空间的维数等于向量组的秩">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m\in\mathbb{R}^n`}</M>，<M>{String.raw`r=r(\alpha_1,\ldots,\alpha_m)`}</M> 是向量组的秩。则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 的一个极大线性无关组是 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M> 的一组基；
          </li>
          <li>
            <M>{String.raw`\dim L(\alpha_1,\ldots,\alpha_m)=r`}</M>；
          </li>
          <li>
            对 <M>{String.raw`\beta\in\mathbb{R}^n`}</M>，<M>{String.raw`\beta\in L(\alpha_1,\ldots,\alpha_m)`}</M> 当且仅当 <M>{String.raw`r(\alpha_1,\ldots,\alpha_m,\beta)=r`}</M>。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>（1）设 <M>I</M> 是向量组的一个极大线性无关组。由 §3.3.1，<M>I</M> 与整个向量组等价，因此它们生成同一个子空间 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M>；又 <M>I</M> 线性无关，所以 <M>I</M> 是该子空间的一组基。由秩的定义，<M>I</M> 含 <M>r</M> 个向量。
        </p>
        <p>
          （2）由（1），<M>{String.raw`I`}</M> 是 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M> 的基，而极大无关组所含向量个数等于秩 <M>r</M>；于是由维数定义，<M>{String.raw`\dim L(\alpha_1,\ldots,\alpha_m)=r`}</M>。
        </p>
        <p>
          （3）<M>{String.raw`\beta\in L(\alpha_1,\ldots,\alpha_m)`}</M> 等价于 <M>\beta</M> 可由 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性表示；由 §3.3 的秩性质，这等价于加入 <M>\beta</M> 后向量组的秩不增加，即 <M>{String.raw`r(\alpha_1,\ldots,\alpha_m,\beta)=r`}</M>。
        </p>
      </Theorem>

      <Example
        label="例 3.24"
        title="判断基与求维数：无关和生成缺一不可"
        tag="基础"
        problem={
          <>
            <p>
              在 <M>{String.raw`\mathbb{R}^3`}</M> 中，判断下列向量组是否为 <M>{String.raw`\mathbb{R}^3`}</M> 的一组基；若不是，求它们生成的子空间的维数与一组基：
            </p>
            <p>
              （1）<M>{String.raw`\alpha_1=(1,2,0)^{\mathrm T}`}</M>，<M>{String.raw`\alpha_2=(0,1,1)^{\mathrm T}`}</M>，
              <M>{String.raw`\alpha_3=(1,1,-1)^{\mathrm T}`}</M>；
            </p>
            <p>
              （2）<M>{String.raw`\beta_1=(2,1,0)^{\mathrm T}`}</M>，<M>{String.raw`\beta_2=(0,2,1)^{\mathrm T}`}</M>，
              <M>{String.raw`\beta_3=(1,0,2)^{\mathrm T}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            <p>
              三个 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量是否为基，只需看它们是否线性无关；把它们作为列排成 <M>{String.raw`3\times3`}</M> 矩阵，算行列式即可。
              若行列式为 <M>0</M>，再找一组极大无关组。
            </p>
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>以 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 为列，得
            </p>
            <Eq>{String.raw`\det\begin{pmatrix}1&0&1\\2&1&1\\0&1&-1\end{pmatrix}=1\cdot(-2)-0+1\cdot2=0.`}</Eq>
            <p>
              所以它们线性相关，不是基。进一步，
            </p>
            <Eq>{String.raw`\alpha_1-\alpha_2-\alpha_3=(1,2,0)-(0,1,1)-(1,1,-1)=(0,0,0),`}</Eq>
            <p>
              即 <M>{String.raw`\alpha_3=\alpha_1-\alpha_2`}</M>；而 <M>{String.raw`\alpha_1,\alpha_2`}</M> 不成比例、线性无关。因此 <M>{String.raw`\{\alpha_1,\alpha_2\}`}</M> 是一个极大无关组，
              <M>{String.raw`L(\alpha_1,\alpha_2,\alpha_3)=L(\alpha_1,\alpha_2)`}</M>，维数为 <M>2</M>，一组基为 <M>{String.raw`\alpha_1,\alpha_2`}</M>。
            </p>
            <p>
              <strong>（2）</strong>同样计算：
            </p>
            <Eq>{String.raw`\det\begin{pmatrix}2&0&1\\1&2&0\\0&1&2\end{pmatrix}=2\cdot4-0+1\cdot1=9\ne0.`}</Eq>
            <p>
              所以 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 线性无关；由定理 3.4.3（3），三个线性无关的 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量自动生成整个 <M>{String.raw`\mathbb{R}^3`}</M>，因此它们是一组基，生成的子空间维数为 <M>3</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            在 <M>{String.raw`\mathbb{R}^3`}</M> 中，三个向量是否为基，最方便的是看行列式：<M>{String.raw`\det\ne0`}</M> 即线性无关，也自动生成整个 <M>{String.raw`\mathbb{R}^3`}</M>。
            若 <M>{String.raw`\det=0`}</M>，说明有冗余，可用极大无关组给出生成子空间的一组基，维数等于秩。
          </>
        }
        pitfall={
          <>
            把“线性无关”与“基”当成同义词：在 <M>{String.raw`\mathbb{R}^3`}</M> 中正好三个向量时二者等价，但换成子空间或向量个数不是 <M>3</M> 时，还要检查是否生成。
            另外，<M>{String.raw`\det=0`}</M> 不等于“没有基”，只是基中向量少于 <M>3</M> 个。
          </>
        }
        method={
          <>
            先数向量个数与空间维数：<M>n</M> 个 <M>n</M> 维向量就用行列式；行列式为 <M>0</M> 时化行阶梯形找主元列（极大无关组），再用 <M>{String.raw`\dim L=r`}</M> 写维数。
          </>
        }
      />

      <h3>三、坐标</h3>

      <p>
        基一旦确定，<M>V</M> 中的每个向量都可以用基向量“装配”出来。由基生成 <M>V</M>，表示一定存在；下面的定理 3.4.5 将说明表示还是唯一的。
        于是这组系数就可以当作向量在基下的“门牌号”。但要记住：门牌号是相对于基的；换了基，门牌号一般要换。
      </p>

      <Definition label="定义 3.4.5" title="坐标">
        <p>
          设 <M>{String.raw`(\alpha_1,\ldots,\alpha_m)`}</M> 是子空间 <M>V</M> 的一组<strong>有序基</strong>，<M>{String.raw`\beta\in V`}</M>。若
        </p>
        <Eq>{String.raw`\beta=x_1\alpha_1+x_2\alpha_2+\cdots+x_m\alpha_m,`}</Eq>
        <p>
          则称列向量 <M>{String.raw`(x_1,\ldots,x_m)^{\mathrm T}`}</M> 为 <M>\beta</M> 在基 <M>{String.raw`(\alpha_1,\ldots,\alpha_m)`}</M> 下的<strong>坐标向量</strong>，<M>x_i</M> 称为第 <M>i</M> 个坐标，记作 <M>{String.raw`[\beta]_B`}</M>。
        </p>
        <p>
          坐标分量的个数是 <M>{String.raw`\dim V=m`}</M>，不一定等于原空间 <M>{String.raw`\mathbb{R}^n`}</M> 的维数 <M>n</M>；坐标向量的顺序必须与基向量的顺序一致。
        </p>
      </Definition>

      <Theorem label="定理 3.4.5" title="坐标的存在性与唯一性">
        <p>
          设 <M>{String.raw`(\alpha_1,\ldots,\alpha_m)`}</M> 是子空间 <M>V</M> 的一组基，则每个 <M>{String.raw`\beta\in V`}</M> 都可以唯一地写成
        </p>
        <Eq>{String.raw`\beta=x_1\alpha_1+x_2\alpha_2+\cdots+x_m\alpha_m.`}</Eq>
        <p>
          <strong>证明：</strong>因为 <M>{String.raw`V=L(\alpha_1,\ldots,\alpha_m)`}</M>，表示存在。设
        </p>
        <Eq>{String.raw`\beta=x_1\alpha_1+\cdots+x_m\alpha_m=y_1\alpha_1+\cdots+y_m\alpha_m,`}</Eq>
        <p>
          两式相减得
        </p>
        <Eq>{String.raw`(x_1-y_1)\alpha_1+\cdots+(x_m-y_m)\alpha_m=0.`}</Eq>
        <p>
          由于 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关，只能有 <M>{String.raw`x_i-y_i=0`}</M>（<M>i=1,\ldots,m</M>），即两组坐标完全相同。
        </p>
        <p>
          因此，基 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 给出了 <M>V</M> 与 <M>{String.raw`\mathbb{R}^m`}</M> 之间的一一对应：每个 <M>{String.raw`\beta\in V`}</M> 对应唯一坐标向量；反过来，每个 <M>{String.raw`x\in\mathbb{R}^m`}</M> 也对应 <M>{String.raw`\sum_{i=1}^m x_i\alpha_i\in V`}</M>。
        </p>
      </Theorem>

      <Corollary label="推论 3.4.2" title="标准基下的坐标就是分量">
        <p>
          在 <M>{String.raw`\mathbb{R}^n`}</M> 的标准基 <M>{String.raw`e_1,\ldots,e_n`}</M> 下，向量 <M>{String.raw`\alpha=(a_1,\ldots,a_n)^{\mathrm T}`}</M> 的坐标向量就是 <M>{String.raw`(a_1,\ldots,a_n)^{\mathrm T}`}</M>。
        </p>
      </Corollary>

      <p>
        这是因为 <M>{String.raw`\alpha=a_1e_1+\cdots+a_ne_n`}</M>，再由坐标唯一性即得。也就是说，平时写的“分量”本身是一组特定坐标（标准基下的坐标）；换一组非标准基，坐标一般就与分量不同。
      </p>

      <p>
        例如在 <M>{String.raw`\mathbb{R}^2`}</M> 中取 <M>{String.raw`v=(3,1)^{\mathrm T}`}</M>。在标准基 <M>{String.raw`e_1,e_2`}</M> 下，<M>{String.raw`v=3e_1+1e_2`}</M>，坐标是 <M>{String.raw`(3,1)^{\mathrm T}`}</M>。
        若取斜基 <M>{String.raw`b_1=(1,1)^{\mathrm T}`}</M>、<M>{String.raw`b_2=(1,-1)^{\mathrm T}`}</M>，则同一个向量
        <M>{String.raw`v=2b_1+1b_2`}</M>，坐标变为 <M>{String.raw`(2,1)^{\mathrm T}`}</M>。向量箭头没有变，变的是坐标网格和读数方式。
      </p>

      <Figure
        label="图 3.7"
        caption={
          <>
            同一个向量在不同基下的坐标。左：在标准基 <M>{String.raw`e_1,e_2`}</M> 下，
            <M>{String.raw`v=3e_1+e_2`}</M>，坐标为 <M>{String.raw`(3,1)`}</M>；右：在斜基 <M>{String.raw`b_1=(1,1)`}</M>、<M>{String.raw`b_2=(1,-1)`}</M> 下，
            <M>{String.raw`v=2b_1+b_2`}</M>，坐标为 <M>{String.raw`(2,1)`}</M>。两幅图中的箭头 <M>v</M> 完全相同；坐标网格分别沿两组基向量的方向画出。
          </>
        }
      >
        <div
          className="figure-scroll"
          tabIndex={0}
          role="group"
          aria-label="图 3.7 同一向量在标准基与斜基下的坐标（窄屏可左右滑动）"
        >
          <CoordinateGridFigure />
        </div>
      </Figure>

      <Example
        label="例 3.25"
        title="同一向量的三套坐标"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`e_1,e_2,e_3`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 的标准基，并设
            </p>
            <Eq>{String.raw`\alpha_1=(1,1,0)^{\mathrm T},\ \alpha_2=(1,0,1)^{\mathrm T},\ \alpha_3=(0,1,1)^{\mathrm T};\qquad \beta_1=(1,0,0)^{\mathrm T},\ \beta_2=(1,1,0)^{\mathrm T},\ \beta_3=(1,1,1)^{\mathrm T}.`}</Eq>
            <p>（1）验证 <M>{String.raw`(\alpha_1,\alpha_2,\alpha_3)`}</M> 与 <M>{String.raw`(\beta_1,\beta_2,\beta_3)`}</M> 都是 <M>{String.raw`\mathbb{R}^3`}</M> 的基；</p>
            <p>（2）求 <M>{String.raw`v=(2,1,3)^{\mathrm T}`}</M> 在标准基、<M>{String.raw`(\alpha_1,\alpha_2,\alpha_3)`}</M>、<M>{String.raw`(\beta_1,\beta_2,\beta_3)`}</M> 下的坐标。</p>
          </>
        }
        idea={
          <>
            <p>
              验证基：三阶方阵的行列式非零即可。求坐标：把 <M>{String.raw`v=c_1\alpha_1+c_2\alpha_2+c_3\alpha_3`}</M>（对 <M>\beta</M> 基同理）写成线性方程组，或者对以基向量为列的增广矩阵作初等行变换。
              <M>{String.raw`\beta`}</M> 基对应的矩阵是上三角形，可以直接回代。
            </p>
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>两组向量的行列式分别为
            </p>
            <Eq>{String.raw`\det\begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix}=-2\ne0,\qquad\det\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}=1\ne0.`}</Eq>
            <p>
              因此两组向量都线性无关；由定理 3.4.3（3），<M>{String.raw`\mathbb{R}^3`}</M> 中三个线性无关的向量自动成为一组基。
            </p>
            <p>
              <strong>（2）</strong>在标准基下，坐标就是分量：<M>{String.raw`[v]_{e}=(2,1,3)^{\mathrm T}`}</M>。
            </p>
            <p>
              设 <M>{String.raw`v=c_1\alpha_1+c_2\alpha_2+c_3\alpha_3`}</M>，比较分量得
            </p>
            <Eq>{String.raw`\begin{cases}c_1+c_2=2,\\c_1+c_3=1,\\c_2+c_3=3.\end{cases}`}</Eq>
            <p>
              三式相加得 <M>{String.raw`c_1+c_2+c_3=3`}</M>，于是 <M>c_1=0</M>、<M>c_2=2</M>、<M>c_3=1</M>，即
            </p>
            <Eq>{String.raw`[v]_{\alpha}=(0,2,1)^{\mathrm T}.`}</Eq>
            <p>
              再设 <M>{String.raw`v=d_1\beta_1+d_2\beta_2+d_3\beta_3`}</M>，则
            </p>
            <Eq>{String.raw`\begin{cases}d_1+d_2+d_3=2,\\d_2+d_3=1,\\d_3=3,\end{cases}`}</Eq>
            <p>
              解得 <M>d_3=3</M>、<M>d_2=-2</M>、<M>d_1=1</M>，即
            </p>
            <Eq>{String.raw`[v]_{\beta}=(1,-2,3)^{\mathrm T}.`}</Eq>
            <p>
              代回验证：<M>{String.raw`2\alpha_2+\alpha_3=(2,0,2)+(0,1,1)=(2,1,3)`}</M>；
              <M>{String.raw`\beta_1-2\beta_2+3\beta_3=(1,0,0)-(2,2,0)+(3,3,3)=(2,1,3)`}</M>。
              同一个向量 <M>v</M>，在三组基下的坐标分别为 <M>{String.raw`(2,1,3)^{\mathrm T}`}</M>、<M>{String.raw`(0,2,1)^{\mathrm T}`}</M>、<M>{String.raw`(1,-2,3)^{\mathrm T}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            坐标向量依赖于<strong>基</strong>以及基向量的<strong>次序</strong>；同一个向量在不同基下坐标一般不同。标准基下坐标恰好是分量；一般基下坐标要通过解线性方程组求得。
          </>
        }
        pitfall={
          <>
            把 <M>v</M> 的分量 <M>{String.raw`(2,1,3)`}</M> 直接当作 α 基或 β 基下的坐标；或者在解方程时把方程组的系数顺序与基向量的顺序写乱。
          </>
        }
        method={
          <>
            先验证基（行列式或秩）→ 以基向量为列写出 <M>{String.raw`Ax=v`}</M> → 解线性方程组 → 把结果代回验证。上三角形状的基矩阵可直接由回代求坐标。
          </>
        }
      />

      <h4>求坐标：先确认基，再解线性方程组</h4>

      <p>
        设 <M>{String.raw`(\alpha_1,\ldots,\alpha_m)`}</M> 是子空间 <M>V</M> 的基，<M>{String.raw`\beta\in V`}</M>。要求 <M>\beta</M> 的坐标 <M>{String.raw`x=(x_1,\ldots,x_m)^{\mathrm T}`}</M>，就是解方程
      </p>
      <Eq>{String.raw`\alpha_1x_1+\alpha_2x_2+\cdots+\alpha_mx_m=\beta.`}</Eq>
      <p>
        把基向量作为列排成矩阵 <M>{String.raw`A=(\alpha_1\ \alpha_2\ \cdots\ \alpha_m)`}</M>，则方程就是 <M>{String.raw`Ax=\beta`}</M>。对增广矩阵 <M>{String.raw`[A\mid\beta]`}</M> 作初等行变换，化为行最简形，
        <M>x</M> 就从增广列中读出。因为基向量线性无关且 <M>{String.raw`\beta\in V`}</M>，方程组的解存在且唯一。
      </p>
      <p>
        如果 <M>{String.raw`\beta\notin V`}</M>，那么 <M>{String.raw`[A\mid\beta]`}</M> 化为阶梯形后会出现“<M>0=</M>非零”的行，方程组无解；这时 <M>\beta</M> 没有相对于 <M>V</M> 的坐标。
        另外，如果题目给的是<strong>生成组</strong>而不是基，必须先取极大无关组（主元列）作为基，再解方程；生成组有冗余时直接解方程会得到不唯一的系数，那些系数不是坐标。
      </p>

      <Example
        label="例 3.26"
        title="生成子空间的基、维数与坐标：列排法"
        tag="考试风格"
        problem={
          <>
            <p>
              在 <M>{String.raw`\mathbb{R}^4`}</M> 中，设
            </p>
            <Eq>{String.raw`\alpha_1=(1,2,0,1)^{\mathrm T},\ \alpha_2=(2,1,1,0)^{\mathrm T},\ \alpha_3=(0,1,-1,2)^{\mathrm T},\ \alpha_4=(3,3,1,1)^{\mathrm T},`}</Eq>
            <p>
              令 <M>{String.raw`V=L(\alpha_1,\alpha_2,\alpha_3,\alpha_4)`}</M>。
            </p>
            <p>（1）求 <M>V</M> 的一组基与 <M>{String.raw`\dim V`}</M>；</p>
            <p>（2）判断 <M>{String.raw`\beta=(0,6,-4,8)^{\mathrm T}`}</M> 是否属于 <M>V</M>；若属于，求它在（1）所选基下的坐标；</p>
            <p>（3）判断 <M>{String.raw`\delta=(1,0,0,0)^{\mathrm T}`}</M> 是否属于 <M>V</M>。</p>
          </>
        }
        idea={
          <>
            <p>
              生成组的基由主元列给出：把向量竖着排成矩阵，作初等行变换到行最简形，主元列对应的原向量就是一组极大无关组，主元个数就是秩，也就是生成子空间的维数。
              判断是否属于子空间、求坐标，都在选定的基上解线性方程组。
            </p>
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>以 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3,\alpha_4`}</M> 为列，作初等行变换：
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&2&0&3\\2&1&1&3\\0&1&-1&1\\1&0&2&1\end{pmatrix}\sim\begin{pmatrix}1&0&0&1\\0&1&0&1\\0&0&1&0\\0&0&0&0\end{pmatrix}.`}</Eq>
            <p>
              主元在第 <M>1,2,3</M> 列，故 <M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=3`}</M>，<M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 是一个极大无关组；
              同时从最后一列可以读出 <M>{String.raw`\alpha_4=\alpha_1+\alpha_2`}</M>。因此 <M>V</M> 的一组基为
              <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M>，<M>{String.raw`\dim V=3`}</M>。
            </p>
            <p>
              <strong>（2）</strong>解 <M>{String.raw`c_1\alpha_1+c_2\alpha_2+c_3\alpha_3=\beta`}</M>。对增广矩阵作行变换：
            </p>
            <Eq>{String.raw`\left(\begin{array}{ccc|c}1&2&0&0\\2&1&1&6\\0&1&-1&-4\\1&0&2&8\end{array}\right)\sim\left(\begin{array}{ccc|c}1&0&0&2\\0&1&0&-1\\0&0&1&3\\0&0&0&0\end{array}\right).`}</Eq>
            <p>
              最后一个方程是 <M>0=0</M>，方程组有解且解唯一：<M>{String.raw`(c_1,c_2,c_3)=(2,-1,3)`}</M>。所以 <M>\beta\in V</M>，
              且 <M>{String.raw`[\beta]_B=(2,-1,3)^{\mathrm T}`}</M>（<M>B=(\alpha_1,\alpha_2,\alpha_3)</M>）。代回：
              <M>{String.raw`2\alpha_1-\alpha_2+3\alpha_3=(0,6,-4,8)`}</M>。
            </p>
            <p>
              <strong>（3）</strong>解 <M>{String.raw`c_1\alpha_1+c_2\alpha_2+c_3\alpha_3=\delta`}</M>：
            </p>
            <Eq>{String.raw`\left(\begin{array}{ccc|c}1&2&0&1\\2&1&1&0\\0&1&-1&0\\1&0&2&0\end{array}\right)\sim\left(\begin{array}{ccc|c}1&0&0&0\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{array}\right).`}</Eq>
            <p>
              最后一行表示 <M>0=1</M>，矛盾，所以方程组无解，<M>\delta\notin V</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            求生成子空间的基：<strong>以向量为列排矩阵 → 初等行变换 → 主元列对应原向量组</strong>；维数 = 秩 = 主元个数。判断 <M>\beta</M> 是否属于子空间、求坐标：在选定的基上解线性方程组；无解就不属于，有解且唯一就是坐标。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`\alpha_4`}</M> 也放进坐标方程，导致解不唯一；或把主元列的<strong>列标号</strong>与主元列本身混为一谈。主元列对应的是原向量组中同位置的向量；<M>{String.raw`\alpha_4`}</M> 是非主元列，应由主元列表示，而不是拿来当坐标基。
          </>
        }
        method={
          <>
            列排法四步：<strong>竖排向量 → 行变换 → 读主元列 → 取原向量为基</strong>；坐标题再加一步：<strong>解 <M>{String.raw`[B\mid\beta]`}</M> 读增广列</strong>。最后把坐标代回验证。
          </>
        }
      />

      <p>
        如果基向量恰好两两正交，求坐标不必解方程组：只要给 <M>\beta</M> 分别与每个基向量作内积，利用正交性就能把其他系数“消掉”。这正是 §3.2.4 正交性的好处。
      </p>

      <Theorem label="定理 3.4.6" title="正交基下的坐标公式">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 是子空间 <M>V</M> 的一组<strong>正交基</strong>（两两正交的非零向量），<M>{String.raw`\beta\in V`}</M>，则
        </p>
        <Eq>{String.raw`\beta=\sum_{i=1}^m c_i\alpha_i,\qquad c_i=\frac{\beta\cdot\alpha_i}{\alpha_i\cdot\alpha_i}\quad(i=1,\ldots,m).`}</Eq>
        <p>
          若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 还是单位向量（标准正交基），则公式简化为 <M>{String.raw`c_i=\beta\cdot\alpha_i`}</M>。
        </p>
        <p>
          <strong>证明：</strong>正交的非零向量组线性无关（§3.2.4），又它是 <M>V</M> 的基，所以坐标 <M>c_1,\ldots,c_m</M> 存在且唯一。将
          <M>{String.raw`\beta=\sum_{j=1}^m c_j\alpha_j`}</M> 两边与 <M>{String.raw`\alpha_i`}</M> 作内积：
        </p>
        <Eq>{String.raw`\beta\cdot\alpha_i=\sum_{j=1}^m c_j(\alpha_j\cdot\alpha_i)=c_i(\alpha_i\cdot\alpha_i),`}</Eq>
        <p>
          其中最后一步用了 <M>{String.raw`\alpha_j\cdot\alpha_i=0`}</M>（<M>j\ne i</M>）。因为 <M>{String.raw`\alpha_i\ne0`}</M>，有 <M>{String.raw`\alpha_i\cdot\alpha_i>0`}</M>，两边除以它即得公式。
        </p>
      </Theorem>

      <Example
        label="例 3.27"
        title="正交基下用内积直接求坐标"
        tag="基础"
        problem={
          <>
            <p>
              已知 <M>{String.raw`\alpha_1=(1,1,0)^{\mathrm T}`}</M>、<M>{String.raw`\alpha_2=(1,-1,0)^{\mathrm T}`}</M>、
              <M>{String.raw`\alpha_3=(0,0,2)^{\mathrm T}`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 的一组基，<M>{String.raw`\beta=(5,1,6)^{\mathrm T}`}</M>。
            </p>
            <p>（1）验证 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 两两正交；</p>
            <p>（2）用正交基坐标公式求 <M>\beta</M> 的坐标；</p>
            <p>（3）用解线性方程组的方法核对。</p>
          </>
        }
        idea={
          <>
            <p>
              先算三个内积，确认正交基；再用 <M>{String.raw`c_i=(\beta\cdot\alpha_i)/(\alpha_i\cdot\alpha_i)`}</M>。最后用分量方程核对，顺便体会正交基把“解方程”变成了“算内积”。
            </p>
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>逐一计算：
            </p>
            <Eq>{String.raw`\alpha_1\cdot\alpha_2=1-1+0=0,\qquad \alpha_1\cdot\alpha_3=0,\qquad \alpha_2\cdot\alpha_3=0.`}</Eq>
            <p>
              三个向量两两正交且都非零，所以是一组正交基。它们的长度平方分别为
            </p>
            <Eq>{String.raw`\alpha_1\cdot\alpha_1=2,\qquad \alpha_2\cdot\alpha_2=2,\qquad \alpha_3\cdot\alpha_3=4.`}</Eq>
            <p>
              <strong>（2）</strong>按公式：
            </p>
            <Eq>{String.raw`c_1=\frac{\beta\cdot\alpha_1}{\alpha_1\cdot\alpha_1}=\frac{5+1}{2}=3,\qquad c_2=\frac{5-1}{2}=2,\qquad c_3=\frac{6\cdot2}{4}=3.`}</Eq>
            <p>
              所以 <M>{String.raw`[\beta]=(3,2,3)^{\mathrm T}`}</M>。代回：
              <M>{String.raw`3\alpha_1+2\alpha_2+3\alpha_3=(3,3,0)+(2,-2,0)+(0,0,6)=(5,1,6)`}</M>。
            </p>
            <p>
              <strong>（3）</strong>设 <M>{String.raw`\beta=c_1\alpha_1+c_2\alpha_2+c_3\alpha_3`}</M>，比较三个分量得
            </p>
            <Eq>{String.raw`\begin{cases}c_1+c_2=5,\\c_1-c_2=1,\\2c_3=6,\end{cases}`}</Eq>
            <p>
              解得 <M>c_1=3</M>、<M>c_2=2</M>、<M>c_3=3</M>，与（2）一致。
            </p>
          </>
        }
        keyPoint={
          <>
            正交基下 <M>{String.raw`c_i=\dfrac{\beta\cdot\alpha_i}{\alpha_i\cdot\alpha_i}`}</M>；分母是 <M>{String.raw`\alpha_i`}</M> 与自身的内积，不是 <M>{String.raw`\lVert\alpha_i\rVert`}</M>。正交性使每一项 <M>{String.raw`\beta\cdot\alpha_i`}</M> 中只剩 <M>{String.raw`c_i`}</M> 一个未知数。
          </>
        }
        pitfall={
          <>
            公式记错或分母漏掉平方：<M>{String.raw`\alpha_i\cdot\alpha_i=\lVert\alpha_i\rVert^2`}</M>，不是 <M>{String.raw`\lVert\alpha_i\rVert`}</M>；使用公式前也要确认这些向量确实两两正交且非零。
          </>
        }
        method={
          <>
            正交基求坐标三步：<strong>确认两两正交且非零 → 对每个基向量作内积并除以自身内积 → 代回验证</strong>。若基不对称，宁可回到解方程，也不要套错公式。
          </>
        }
      />

      <h3>四、基、维数与秩：把方法串起来</h3>

      <p>
        本节的内容落到题型上，主要就是三类：判断一组向量是不是基；求生成子空间的基与维数；求坐标（以及判断一个向量是否属于该子空间）。下表把这些操作放在一起；遇到具体题时，先判断它属于哪一类。
      </p>

      <div className="table-scroll">
        <table className="editorial-table">
          <thead>
            <tr>
              <th>任务</th>
              <th>操作</th>
              <th>依据 / 注意</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                判断 <M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M> 是否为 <M>{String.raw`\mathbb{R}^n`}</M> 的基
              </td>
              <td>
                以 α 为列作 <M>{String.raw`n\times n`}</M> 矩阵 <M>A</M>，算 <M>{String.raw`\det A`}</M>（或化阶梯形求秩）
              </td>
              <td>
                <M>{String.raw`\det A\ne0`}</M> ⇔ 线性无关 ⇔ 基（定理 3.4.3（3））。向量个数不是 <M>n</M> 或空间是子空间时，要另查生成
              </td>
            </tr>
            <tr>
              <td>
                求 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M> 的基与维数
              </td>
              <td>
                以 α 为列排成矩阵，作初等行变换到行最简形；主元列对应原向量组的一组极大无关组
              </td>
              <td>
                极大无关组是基；<M>{String.raw`\dim L=r(\alpha_1,\ldots,\alpha_m)`}</M>（定理 3.4.4）。注意主元列对应原向量，而非化形后的列
              </td>
            </tr>
            <tr>
              <td>
                判断 <M>\beta</M> 是否属于 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M>
              </td>
              <td>
                解 <M>{String.raw`A x=\beta`}</M>，或比较 <M>{String.raw`r(A)`}</M> 与 <M>{String.raw`r([A\mid\beta])`}</M>
              </td>
              <td>
                有解 ⇔ 属于；无解 ⇔ 不属于（定理 3.4.4（3））
              </td>
            </tr>
            <tr>
              <td>
                求 <M>\beta</M> 在基 <M>{String.raw`B=(\beta_1,\ldots,\beta_m)`}</M> 下的坐标
              </td>
              <td>
                解 <M>{String.raw`[B\mid\beta]`}</M>，读增广列；若基正交，用 <M>{String.raw`c_i=(\beta\cdot\alpha_i)/(\alpha_i\cdot\alpha_i)`}</M>
              </td>
              <td>
                基线性无关且 <M>{String.raw`\beta\in V`}</M> 时解唯一（定理 3.4.5、3.4.6）；标准基下坐标 = 分量
              </td>
            </tr>
            <tr>
              <td>
                含参数：何时为基、何时降维
              </td>
              <td>
                算出含参数的式子（常是行列式），因式分解；再对使式子为 <M>0</M> 的参数逐一代入，检查秩
              </td>
              <td>
                参数分类要写全；<M>{String.raw`\det=0`}</M> 的不同参数值可能对应不同维数（如例 3.28 的 <M>a=1</M> 与 <M>a=-2</M>）
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        含参数的问题最容易漏情况：一定要把所有使关键式子为零的参数值找出来，逐个代入检查；不能看到行列式为零就统一写成“维数为 2”。
      </p>

      <Example
        label="例 3.28"
        title="含参数的基与维数：先分解，再分类"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`a\in\mathbb{R}`}</M>，<M>{String.raw`\alpha_1=(1,1,a)^{\mathrm T}`}</M>、<M>{String.raw`\alpha_2=(1,a,1)^{\mathrm T}`}</M>、
              <M>{String.raw`\alpha_3=(a,1,1)^{\mathrm T}`}</M>。
            </p>
            <p>（1）<M>a</M> 取何值时，<M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 的一组基？</p>
            <p>（2）当它们不是基时，分别求 <M>{String.raw`L(\alpha_1,\alpha_2,\alpha_3)`}</M> 的维数与一组基。</p>
          </>
        }
        idea={
          <>
            <p>
              三个 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量是否为基，由行列式是否为零决定。将行列式展开并因式分解；令其为零得到参数的特殊值，再逐个代入原向量组，判断秩。
            </p>
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>以 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 为列，计算行列式：
            </p>
            <Eq>{String.raw`\det\begin{pmatrix}1&1&a\\1&a&1\\a&1&1\end{pmatrix}=(a-1)-(1-a)+a(1-a^2)=-(a-1)^2(a+2).`}</Eq>
            <p>
              三个向量线性无关当且仅当 <M>{String.raw`\det\ne0`}</M>，即 <M>{String.raw`a\ne1`}</M> 且 <M>{String.raw`a\ne-2`}</M>。由定理 3.4.3（3），此时它们是 <M>{String.raw`\mathbb{R}^3`}</M> 的一组基。
            </p>
            <p>
              <strong>（2）</strong>
            </p>
            <p>
              当 <M>a=1</M> 时，三个向量都等于 <M>{String.raw`(1,1,1)^{\mathrm T}`}</M>，所以
              <M>{String.raw`L(\alpha_1,\alpha_2,\alpha_3)=L((1,1,1)^{\mathrm T})`}</M>，维数为 <M>1</M>，一组基为 <M>{String.raw`(1,1,1)^{\mathrm T}`}</M>。
            </p>
            <p>
              当 <M>a=-2</M> 时，
            </p>
            <Eq>{String.raw`\alpha_1=(1,1,-2)^{\mathrm T},\quad \alpha_2=(1,-2,1)^{\mathrm T},\quad \alpha_3=(-2,1,1)^{\mathrm T},`}</Eq>
            <p>
              并且 <M>{String.raw`\alpha_1+\alpha_2+\alpha_3=0`}</M>，所以 <M>{String.raw`\alpha_3=-\alpha_1-\alpha_2`}</M>；而 <M>{String.raw`\alpha_1,\alpha_2`}</M> 不成比例，线性无关。
              因此 <M>{String.raw`\alpha_1,\alpha_2`}</M> 是一个极大无关组，维数为 <M>2</M>，一组基为 <M>{String.raw`\alpha_1,\alpha_2`}</M>。
            </p>
            <p>
              综上：<M>{String.raw`a\notin\{1,-2\}`}</M> 时是基（维数 <M>3</M>）；<M>a=1</M> 时维数为 <M>1</M>；<M>a=-2</M> 时维数为 <M>2</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数的 <M>{String.raw`3\times3`}</M> 行列式要因式分解；<M>{String.raw`\det=0`}</M> 后必须把每个参数值代入，分别看秩。这里 <M>a=1</M> 与 <M>a=-2</M> 都使行列式为 <M>0</M>，但对应的维数分别是 <M>1</M> 和 <M>2</M>。
          </>
        }
        pitfall={
          <>
            只写 <M>{String.raw`a\ne1`}</M> 或漏掉 <M>a=-2</M>；或把 <M>{String.raw`\det=0`}</M> 一律说成维数 <M>2</M>，忘记 <M>a=1</M> 时三个向量完全重合、维数为 <M>1</M>。
          </>
        }
        method={
          <>
            先算行列式并因式分解 → 非零则无关、是基 → 零点逐一代入原向量组 → 找极大无关组（或直接观察成比例/非平凡关系）→ 定维数、写基。最后把分类结论汇总成一句话。
          </>
        }
      />

      <Example
        label="例 3.29"
        title="证明：在子空间外加一个向量的扩充"
        tag="证明"
        problem={
          <>
            <p>
              设 <M>V</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的子空间，<M>{String.raw`\alpha_1,\ldots,\alpha_m\ (m\ge1)`}</M> 是 <M>V</M> 的一组基，
              <M>{String.raw`\beta\in\mathbb{R}^n`}</M> 但 <M>{String.raw`\beta\notin V`}</M>。令
            </p>
            <Eq>{String.raw`W=L(\alpha_1,\ldots,\alpha_m,\beta).`}</Eq>
            <p>（1）证明 <M>{String.raw`\alpha_1,\ldots,\alpha_m,\beta`}</M> 线性无关；</p>
            <p>（2）证明它们是 <M>W</M> 的一组基，并求 <M>{String.raw`\dim W`}</M>；</p>
            <p>（3）写出 <M>{String.raw`\alpha_1+\beta`}</M> 在基 <M>{String.raw`(\alpha_1,\ldots,\alpha_m,\beta)`}</M> 下的坐标。</p>
          </>
        }
        idea={
          <>
            <p>
              要证线性无关，设一个线性组合等于零，然后考察 <M>\beta</M> 的系数：如果非零，<M>\beta</M> 就能由 <M>V</M> 中的向量表示，与 <M>{String.raw`\beta\notin V`}</M> 矛盾；于是 <M>\beta</M> 的系数必须为零，再由原组无关得到其余系数为零。
              生成性由 <M>W</M> 的定义直接给出；坐标则把目标向量写成基向量的组合，读系数。
            </p>
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>设
            </p>
            <Eq>{String.raw`c_1\alpha_1+\cdots+c_m\alpha_m+t\beta=0,\qquad c_1,\ldots,c_m,t\in\mathbb{R}.`}</Eq>
            <p>
              若 <M>{String.raw`t\ne0`}</M>，则
            </p>
            <Eq>{String.raw`\beta=-\frac1t(c_1\alpha_1+\cdots+c_m\alpha_m)\in L(\alpha_1,\ldots,\alpha_m)=V,`}</Eq>
            <p>
              与 <M>{String.raw`\beta\notin V`}</M> 矛盾。所以 <M>t=0</M>。此时
              <M>{String.raw`c_1\alpha_1+\cdots+c_m\alpha_m=0`}</M>；由 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关，得 <M>{String.raw`c_1=\cdots=c_m=0`}</M>。
              因此 <M>{String.raw`\alpha_1,\ldots,\alpha_m,\beta`}</M> 线性无关。
            </p>
            <p>
              <strong>（2）</strong>由 <M>{String.raw`W=L(\alpha_1,\ldots,\alpha_m,\beta)`}</M> 的定义（定理 3.4.1），<M>{String.raw`\alpha_1,\ldots,\alpha_m,\beta`}</M> 生成 <M>W</M>；
              再由（1）它们线性无关。所以它们是 <M>W</M> 的一组基，从而
            </p>
            <Eq>{String.raw`\dim W=m+1.`}</Eq>
            <p>
              这也说明：在一个子空间外添入一个不属于它的向量，会多出一个独立方向，维数增加 <M>1</M>。
            </p>
            <p>
              <strong>（3）</strong>由
            </p>
            <Eq>{String.raw`\alpha_1+\beta=1\cdot\alpha_1+0\cdot\alpha_2+\cdots+0\cdot\alpha_m+1\cdot\beta`}</Eq>
            <p>
              得坐标
            </p>
            <Eq>{String.raw`[\alpha_1+\beta]=(1,0,\ldots,0,1)^{\mathrm T}.`}</Eq>
          </>
        }
        keyPoint={
          <>
            证明“扩充后的向量组无关”的关键，是 <M>{String.raw`\beta\notin V`}</M> 排除了 <M>\beta</M> 系数非零的可能；证明“是基”只需再说明它生成 <M>W</M>（由 <M>W</M> 的定义直接得到）。<M>{String.raw`\dim`}</M> 增加 <M>1</M>。
          </>
        }
        pitfall={
          <>
            只凭“<M>{String.raw`\beta\notin V`}</M>”就断言扩充组线性无关，没有设一般线性组合并讨论系数；或把 <M>{String.raw`\dim W`}</M> 写成 <M>m</M>，漏掉 <M>\beta</M> 新增的一维。
          </>
        }
        method={
          <>
            证明扩充组无关：<strong>设组合为零 → 讨论新向量系数 → 用“不属于原空间”排除非零 → 由原组无关收尾</strong>。证明是基：<strong>无关 + 生成</strong>。求新坐标：<strong>把目标向量写成基向量的组合，读系数</strong>。
          </>
        }
      />

      <BasisCoordinatesLab />

      <ExamNote title="基、维数与坐标：四个得分点">
        <p>
          <strong>判断基要“两条腿”：</strong>线性无关 + 生成 <M>V</M>。<M>{String.raw`\mathbb{R}^n`}</M> 中恰好 <M>n</M> 个向量时，<M>{String.raw`\det\ne0`}</M>（秩为 <M>n</M>）就已经同时保证了两件事；但如果向量个数不是 <M>n</M>，或者 <M>V</M> 是子空间，就必须明确检查“是否在 <M>V</M> 中”“是否撑满 <M>V</M>”。
        </p>
        <p>
          <strong>维数先求秩：</strong><M>{String.raw`\dim L(\alpha_1,\ldots,\alpha_m)=r(\alpha_1,\ldots,\alpha_m)`}</M>。基可以换，但基中向量的个数不变；生成组有冗余时，维数小于向量个数。含参数题用行列式或行变换分类，所有使主元消失的参数值都要讨论。
        </p>
        <p>
          <strong>坐标不是分量：</strong>坐标是相对于基的线性表示系数，通过解 <M>{String.raw`[B\mid\beta]`}</M> 得到；只有标准基下坐标才等于分量。坐标分量的个数等于 <M>{String.raw`\dim V`}</M>，不一定等于 <M>n</M>；交换基向量会交换坐标；<M>{String.raw`\beta\notin V`}</M> 时方程组无解，不存在坐标。
        </p>
        <p>
          <strong>正交基公式要验证前提：</strong>先确认基向量两两正交且非零，再用 <M>{String.raw`c_i=(\beta\cdot\alpha_i)/(\alpha_i\cdot\alpha_i)`}</M>；分母是 <M>{String.raw`\alpha_i\cdot\alpha_i`}</M>，不是 <M>{String.raw`\lVert\alpha_i\rVert`}</M>。标准正交基下才简化为 <M>{String.raw`c_i=\beta\cdot\alpha_i`}</M>。做完坐标题，把坐标代回 <M>{String.raw`\sum c_i\alpha_i=\beta`}</M> 检查。
        </p>
      </ExamNote>

      <Pitfall title="基与坐标的四个常见错误">
        <ul>
          <li>
            <strong>把“线性无关”直接等于“基”：</strong>两个线性无关向量在 <M>{String.raw`\mathbb{R}^3`}</M> 中只生成一个平面；子空间中的无关组也可能撑不满。基还必须生成 <M>V</M>。
          </li>
          <li>
            <strong>把向量个数当维数：</strong><M>{String.raw`\dim L`}</M> 是极大无关组中向量的个数，也就是秩；生成组有冗余时，<M>{String.raw`\dim L`}</M> 小于向量的个数。
          </li>
          <li>
            <strong>把坐标当分量：</strong>只有标准基下坐标才是分量；一般基下的坐标是解方程得到的系数，而且坐标分量的个数等于 <M>{String.raw`\dim V`}</M>，不一定是 <M>n</M>。
          </li>
          <li>
            <strong>正交基公式用错前提或分母：</strong>基向量必须两两正交且非零；分母必须是 <M>{String.raw`\alpha_i\cdot\alpha_i`}</M>，不能写成 <M>{String.raw`\lVert\alpha_i\rVert`}</M> 或 <M>{String.raw`\beta\cdot\beta`}</M>。
          </li>
        </ul>
      </Pitfall>

      <Connection label="知识连接">
        <p>
          本节站在 §3.3 的肩上：极大无关组给出基，向量组的秩给出维数，主元列给出求基的算法；§3.2.4 的正交向量组则给出正交基下的坐标捷径。坐标唯一性还告诉我们：<strong>坐标把线性运算变成了数组运算</strong>——若 <M>u,v</M> 在同一组基下的坐标为 <M>x,y</M>，则 <M>u+v</M>、<M>ku</M> 的坐标就是 <M>x+y</M>、<M>kx</M>。
        </p>
        <p>
          到第四章，齐次线性方程组的解集会成为一个子空间，它的基就是基础解系，维数与自由未知量的个数有关；届时“求基础解系”就是“求解空间的一组基”。
          到第五章，特征向量张成特征子空间，可对角化与正交对角化本质上都是在选一组“好基”。本章只比较“同一向量在不同基下的坐标”，更一般的基变换与过渡矩阵会在后续（第五章）系统处理，这里不展开。
        </p>
      </Connection>

      <KeyTakeaway
        title="§3.4 带走这五点"
        points={[
          <>
            子空间是非空且对加法、数乘封闭的集合；<M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M> 是包含该向量组的最小子空间。
          </>,
          <>
            基 = 线性无关 + 生成 <M>V</M>；维数 = 基中向量的个数，与基的选取无关；<M>{String.raw`\dim\{0\}=0`}</M>。
          </>,
          <>
            极大无关组是 <M>{String.raw`L(\alpha)`}</M> 的基，且 <M>{String.raw`\dim L(\alpha)=r(\alpha)`}</M>；主元列给出求基的算法。
          </>,
          <>
            <M>{String.raw`\mathbb{R}^n`}</M> 的标准基 <M>{String.raw`e_1,\ldots,e_n`}</M> 使 <M>{String.raw`\dim\mathbb{R}^n=n`}</M>；<M>{String.raw`\mathbb{R}^n`}</M> 中 <M>n</M> 个向量是基 ⇔ 行列式非零；子空间的维数不超过 <M>n</M>。
          </>,
          <>
            坐标是基下唯一的表示系数；标准基坐标 = 分量，一般基坐标解 <M>{String.raw`[B\mid\beta]`}</M>；正交基下 <M>{String.raw`c_i=(\beta\cdot\alpha_i)/(\alpha_i\cdot\alpha_i)`}</M>。同一向量换基，坐标改变。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §3.4"
        title="基、维数与坐标：五道题检查你的理解"
        intro="先判断是“基的判定”“求维数”还是“求坐标”；含参数或判断基时，别忘了检查生成性。"
        questions={questions}
      />
    </>
  );
}
