import { OrthogonalProjectionFigure } from '@/components/figures/ch3-s2b-orthogonal';
import { DependenceLab } from '@/components/interactive/DependenceLab';
import { OrthogonalLab } from '@/components/interactive/OrthogonalLab';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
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
/*  随堂检验 · §3.2.3–§3.2.4                                           */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch3-s2b-q1',
    type: 'single',
    layer: 'L1',
    tag: '秩判定',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3\in\mathbb{R}^4`}</M>，
        <M>{String.raw`A=(\alpha_1\ \alpha_2\ \alpha_3)`}</M> 是 <M>{String.raw`4\times3`}</M> 矩阵，且{' '}
        <M>{String.raw`r(A)=2`}</M>。下列说法正确的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关。
      </>,
      <>
        <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性相关，且存在不全为零的{' '}
        <M>{String.raw`k_1,k_2,k_3`}</M> 使 <M>{String.raw`k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0`}</M>。
      </>,
      <>
        <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 中必有一个零向量。
      </>,
      <>
        <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 中任意两个都成比例。
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          <M>A</M> 有 3 列，<M>{String.raw`r(A)=2<3`}</M>，由定理 3.2.5，<M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M>{' '}
          线性相关，也就是存在不全为零的系数使组合为零，所以 B 正确，A 错误。
        </p>
        <p>
          相关并不意味着一定有零向量。例如取{' '}
          <M>{String.raw`\alpha_1=(1,0,1,0)^{T}`}</M>、<M>{String.raw`\alpha_2=(0,1,0,1)^{T}`}</M>、
          <M>{String.raw`\alpha_3=(1,1,1,1)^{T}=\alpha_1+\alpha_2`}</M>，则{' '}
          <M>{String.raw`r(A)=2`}</M>，三个向量都非零，且任意两个都不成比例，所以 C、D 都错。
        </p>
      </>
    ),
    pitfall: (
      <>
        判据用的是 <M>{String.raw`r(A)<m`}</M>，其中 <M>m</M> 是<strong>列数（向量个数）</strong>，不是维数{' '}
        <M>n</M>。本题 <M>m=3</M>，不能拿 <M>{String.raw`r(A)=2`}</M> 去和 <M>n=4</M> 比较。
      </>
    ),
  },
  {
    id: 'ch3-s2b-q2',
    type: 'numeric',
    layer: 'L2',
    tag: '含参数',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(1,0,1)^{T}`}</M>、<M>{String.raw`\alpha_2=(0,1,1)^{T}`}</M>、
        <M>{String.raw`\alpha_3=(1,1,a)^{T}`}</M>。若这三个向量线性相关，则 <M>a=</M> ______。
      </>
    ),
    answer: 2,
    answerText: <M>{String.raw`2`}</M>,
    prefix: <M>{String.raw`a=`}</M>,
    explanation: (
      <>
        <p>
          以这三个向量为列，<M>{String.raw`A=\begin{pmatrix}1&0&1\\0&1&1\\1&1&a\end{pmatrix}`}</M>。作{' '}
          <M>{String.raw`r_3-r_1-r_2`}</M>，第三行变为 <M>{String.raw`(0,0,a-2)`}</M>。
        </p>
        <p>
          当 <M>a=2</M> 时第三行为零行，而前两行显然有主元，<M>{String.raw`r(A)=2<3`}</M>，相关；当{' '}
          <M>a\ne2</M> 时三个主元都在，<M>{String.raw`r(A)=3`}</M>，无关。
        </p>
        <p>
          等价地，<M>{String.raw`|A|=a-2`}</M>，三个三维向量相关当且仅当行列式为零。此时{' '}
          <M>{String.raw`(1,1,2)^{T}=(1,0,1)^{T}+(0,1,1)^{T}`}</M>，也验证了确实相关。
        </p>
      </>
    ),
    pitfall: (
      <>
        先确认是“3 个三维向量”才可以直接用 <M>{String.raw`|A|=0`}</M>；还要检查相关情形下的秩（这里恰为 2），不要把{' '}
        <M>{String.raw`|A|=0`}</M> 与“每个向量都是零”或“秩为 1”混为一谈。
      </>
    ),
  },
  {
    id: 'ch3-s2b-q3',
    type: 'matrix',
    layer: 'L3',
    tag: 'Gram–Schmidt',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(1,1,1)^{T}`}</M>、<M>{String.raw`\alpha_2=(2,0,1)^{T}`}</M>。取{' '}
        <M>{String.raw`u_1=\alpha_1`}</M>，并令{' '}
        <M>{String.raw`u_2=\alpha_2-\frac{(\alpha_2,u_1)}{(u_1,u_1)}u_1`}</M>。求 <M>u_2</M>。
      </>
    ),
    rows: 3,
    cols: 1,
    answer: [[1], [-1], [0]],
    prefix: <M>{String.raw`u_2=`}</M>,
    explanation: (
      <>
        <p>
          先算内积：<M>{String.raw`(\alpha_2,u_1)=2+0+1=3`}</M>，<M>{String.raw`(u_1,u_1)=1+1+1=3`}</M>，所以投影系数是{' '}
          <M>{String.raw`3/3=1`}</M>。
        </p>
        <p>
          <M>{String.raw`u_2=\alpha_2-u_1=(2,0,1)^{T}-(1,1,1)^{T}=(1,-1,0)^{T}`}</M>。
        </p>
        <p>
          检查：<M>{String.raw`(u_2,u_1)=1-1+0=0`}</M>，确实与 <M>u_1</M> 正交。
        </p>
      </>
    ),
    pitfall: (
      <>
        分母是 <M>{String.raw`(u_1,u_1)=3`}</M>，不是 <M>{String.raw`\|u_1\|=\sqrt3`}</M>；投影公式里写的是内积，不是长度本身。另外要减去的是投影向量，而不是只改一个分量。
      </>
    ),
  },
  {
    id: 'ch3-s2b-q4',
    type: 'multiple',
    layer: 'L2',
    tag: '正交向量组',
    prompt: <>下列说法正确的有（多选）：</>,
    options: [
      <>
        若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 两两正交且都非零，则它们线性无关。
      </>,
      <>
        若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关，则它们两两正交。
      </>,
      <>
        零向量与任意向量都正交。
      </>,
      <>
        若 <M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M>{' '}
        的一组标准正交基，则对任意 <M>{String.raw`\beta\in\mathbb{R}^n`}</M>，都有{' '}
        <M>{String.raw`\beta=\sum_{i=1}^{n}(\beta\cdot\alpha_i)\alpha_i`}</M>。
      </>,
      <>
        施密特正交化后的单位化，应当用所有向量长度的总和分别去除每个向量。
      </>,
    ],
    correct: [0, 2, 3],
    explanation: (
      <>
        <p>
          A 对：定理 3.2.7 的关键正是“都非零”；取内积后由 <M>{String.raw`\|\alpha_j\|^2>0`}</M> 才能推出系数为零。
        </p>
        <p>
          B 错：线性无关不保证正交。例如 <M>{String.raw`(1,0)`}</M> 与 <M>{String.raw`(1,1)`}</M> 在{' '}
          <M>{String.raw`\mathbb{R}^2`}</M> 中线性无关，但内积为 1，并不正交。
        </p>
        <p>
          C 对：由内积定义 <M>{String.raw`(0,\beta)=0`}</M>；但零向量不能放进正交向量组或标准正交基。
        </p>
        <p>
          D 对：标准正交基满足两两正交、每个长度为 1，所以系数公式中的分母{' '}
          <M>{String.raw`(\alpha_i,\alpha_i)=\|\alpha_i\|^2=1`}</M>，坐标就是{' '}
          <M>{String.raw`c_i=(\beta,\alpha_i)=\beta\cdot\alpha_i`}</M>。
        </p>
        <p>
          E 错：单位化是<strong>逐向量</strong>进行的：<M>{String.raw`e_i=u_i/\|u_i\|`}</M>，每个向量除以自己的长度，不是除以长度之和。
        </p>
      </>
    ),
    pitfall: (
      <>
        A 中的条件“都非零”不能丢；B 是“正交 ⇒ 无关”的反方向，不成立；D 中的公式只在标准正交基（或把正交基先单位化）下可以省去分母{' '}
        <M>{String.raw`(\alpha_i,\alpha_i)`}</M>。
      </>
    ),
  },
  {
    id: 'ch3-s2b-q5',
    type: 'numeric',
    layer: 'L3',
    tag: '求非零关系',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(2,1,0)^{T}`}</M>、<M>{String.raw`\alpha_2=(1,1,1)^{T}`}</M>、
        <M>{String.raw`\alpha_3=(4,1,-2)^{T}`}</M>。若{' '}
        <M>{String.raw`k_1\alpha_1+k_2\alpha_2+\alpha_3=0`}</M>，则 <M>{String.raw`k_1+k_2=`}</M> ______。
      </>
    ),
    answer: -1,
    answerText: <M>{String.raw`-1`}</M>,
    explanation: (
      <>
        <p>
          把三个分量分别写出来：
        </p>
        <Eq>{String.raw`\begin{cases}2k_1+k_2+4=0,\\ k_1+k_2+1=0,\\ k_2-2=0.\end{cases}`}</Eq>
        <p>
          由第三式得 <M>{String.raw`k_2=2`}</M>，代入第二式得 <M>{String.raw`k_1=-3`}</M>，第一式也满足：
          <M>{String.raw`2(-3)+2+4=0`}</M>。所以 <M>{String.raw`k_1+k_2=-1`}</M>。
        </p>
        <p>
          也可以直接观察：<M>{String.raw`\alpha_3=3\alpha_1-2\alpha_2`}</M>，移项即{' '}
          <M>{String.raw`-3\alpha_1+2\alpha_2+\alpha_3=0`}</M>，于是 <M>{String.raw`k_1=-3,\ k_2=2`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        注意题目是 <M>{String.raw`k_1\alpha_1+k_2\alpha_2+\alpha_3=0`}</M>，不是 <M>{String.raw`\alpha_3=k_1\alpha_1+k_2\alpha_2`}</M>；两种写法差一个负号。由表示式{' '}
        <M>{String.raw`\alpha_3=3\alpha_1-2\alpha_2`}</M> 可知本题 <M>{String.raw`k_1=-3,\ k_2=2`}</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 2B                                                         */
/* ------------------------------------------------------------------ */

export function Section2B() {
  return (
    <>
      <p className="lead">
        给定一组具体的向量，比如{' '}
        <M>{String.raw`\alpha_1=(1,1,2)^{T}`}</M>、<M>{String.raw`\alpha_2=(2,3,5)^{T}`}</M>、
        <M>{String.raw`\alpha_3=(3,5,8)^{T}`}</M>、<M>{String.raw`\alpha_4=(1,0,1)^{T}`}</M>
        ，它们线性相关吗？如果相关，是哪几个相加等于零？上一小节让我们按定义去“试”系数；这一小节给出一套不用猜的办法：把向量按列排成矩阵，把组合系数当作未知量，用第二章的初等行变换与秩，一次算出“有没有非零关系”和“关系是什么”。最后，我们再转向方向互不干扰的<strong>正交向量组</strong>——它们必然线性无关，而且会让坐标计算变得像做内积一样直接。
      </p>

      <h3>三、向量组的线性相关性的确定</h3>

      <h4>1. 列排：把线性组合翻译成矩阵乘法</h4>

      <p>
        设 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 中的{' '}
        <M>m</M> 个向量。把它们<strong>作为列</strong>排成一个 <M>n\times m</M> 矩阵
      </p>
      <Eq>{String.raw`A=(\alpha_1\ \alpha_2\ \cdots\ \alpha_m).`}</Eq>
      <p>
        并记 <M>{String.raw`x=(x_1,\ldots,x_m)^{T}`}</M>。按矩阵乘法的“行乘列”规则，
      </p>
      <Eq>{String.raw`Ax=x_1\alpha_1+x_2\alpha_2+\cdots+x_m\alpha_m.`}</Eq>
      <p>
        这是一个关键的翻译：<strong>左侧的矩阵乘法，恰好就是右侧的线性组合</strong>。于是
      </p>
      <ul>
        <li>
          <M>Ax=0</M> 有非零解 <M>{String.raw`\iff`}</M> 存在不全为零的{' '}
          <M>{String.raw`x_1,\ldots,x_m`}</M> 使 <M>{String.raw`x_1\alpha_1+\cdots+x_m\alpha_m=0`}</M>{' '}
          <M>{String.raw`\iff`}</M> <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性相关；
        </li>
        <li>
          <M>Ax=\beta</M> 有解 <M>{String.raw`\iff`}</M> <M>\beta</M> 能由 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M>{' '}
          线性表示，解 <M>x</M> 就是一组表示系数。
        </li>
      </ul>
      <p>
        所以，判断相关性、求关系、求表示系数，本质上是同一个动作：研究矩阵方程。这里要盯住两个数：
        <strong>行数 <M>n</M> 是维数，列数 <M>m</M> 是向量个数</strong>。后面“秩和谁比较”完全取决于这两个数分别是什么。
      </p>

      <h4>2. 齐次方程组的非零解：数一数自由变量</h4>

      <p>
        齐次方程组 <M>Ax=0</M> 总有零解，所以“有没有非零解”才是问题。用初等行变换把 <M>A</M> 化为行最简形{' '}
        <M>R</M>。行变换不会改变解集：交换两行两次回到原样，第 <M>i</M> 行乘非零数 <M>k</M> 再乘 <M>{String.raw`1/k`}</M>{' '}
        回到原样，第 <M>i</M> 行加上第 <M>j</M> 行的 <M>k</M> 倍再减去 <M>k</M> 倍也回到原样；所以 <M>Ax=0</M> 与{' '}
        <M>Rx=0</M> 同解。
      </p>
      <p>
        设 <M>r(A)=r</M>。行最简形中主元列有 <M>r</M> 个，对应的未知量叫<strong>主元变量</strong>；其余{' '}
        <M>m-r</M> 个未知量叫<strong>自由变量</strong>。把主元列记为{' '}
        <M>{String.raw`p_1<\cdots<p_r`}</M>，则 <M>R</M> 的第 <M>i</M> 个非零行给出
      </p>
      <Eq>{String.raw`x_{p_i}+\sum_{j\notin\{p_1,\ldots,p_r\}}r_{ij}x_j=0,\qquad i=1,\ldots,r.`}</Eq>
      <p>
        主元变量被自由变量唯一确定。于是：
      </p>
      <ul>
        <li>
          若 <M>m-r=0</M>，即 <M>r=m</M>，没有自由变量。此时 <M>R</M> 的前 <M>m</M> 行是单位矩阵，只能{' '}
          <M>x=0</M>；
        </li>
        <li>
          若 <M>r&lt;m</M>，取一个自由变量为 1、其余自由变量为 0，再代回上面的式子解出所有主元变量，就得到一个非零解。
        </li>
      </ul>
      <p>这就证明了下面的基本引理。</p>

      <Theorem label="定理 3.2.4" title="齐次方程组的非零解与秩">
        <p>
          设 <M>A</M> 为 <M>n\times m</M> 矩阵，则齐次方程组 <M>Ax=0</M> 有非零解{' '}
          <M>{String.raw`\iff r(A)<m`}</M>；只有零解 <M>{String.raw`\iff r(A)=m`}</M>。
        </p>
        <p>
          <strong>证明.</strong> 只需证“有非零解 <M>{String.raw`\iff`}</M> 有自由变量”。把 <M>A</M> 用初等行变换化为行最简形{' '}
          <M>R</M>，设主元列为 <M>{String.raw`p_1,\ldots,p_r`}</M>，其中 <M>r=r(A)</M>。
        </p>
        <p>
          若 <M>r=m</M>，所有列都是主元列，没有自由变量；<M>Rx=0</M> 从最后一个方程开始回代，依次得到所有未知量为 0，所以只有零解。
        </p>
        <p>
          若 <M>r&lt;m</M>，取一个非主元列 <M>q</M>，令 <M>{String.raw`x_q=1`}</M>、其余自由变量为 0。由{' '}
          <M>Rx=0</M> 的第 <M>i</M> 行，逐个解出
        </p>
        <Eq>{String.raw`x_{p_i}=-\sum_{j\notin\{p_1,\ldots,p_r\}}r_{ij}x_j\qquad(i=1,\ldots,r),`}</Eq>
        <p>
          就得到 <M>{String.raw`Rx=0`}</M> 的一个解，且它的第 <M>q</M> 个分量是 1，因而是非零解。又 <M>Ax=0</M> 与{' '}
          <M>Rx=0</M> 同解，所以 <M>Ax=0</M> 也有非零解。
        </p>
      </Theorem>

      <p>
        这个证明只用到第二章的阶梯形和秩：<M>r(A)</M> 是行最简形中非零行的个数，也是主元列的个数。我们不需要把第四章“解的结构”整章搬过来，只读“主元变量—自由变量”这一件事就够了。
      </p>

      <h4>3. 秩判定定理与两个常见情形</h4>

      <Theorem label="定理 3.2.5" title="线性相关性的秩判定">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m\in\mathbb{R}^n`}</M>，令{' '}
          <M>{String.raw`A=(\alpha_1\ \cdots\ \alpha_m)`}</M>。则
        </p>
        <Eq>{String.raw`\alpha_1,\ldots,\alpha_m\text{ 线性相关}\iff r(A)<m;`}</Eq>
        <Eq>{String.raw`\alpha_1,\ldots,\alpha_m\text{ 线性无关}\iff r(A)=m.`}</Eq>
        <p>
          <strong>证明.</strong> 由第 1 小节的翻译，<M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性相关等价于{' '}
          <M>Ax=0</M> 有非零解，其中 <M>A</M> 的列数为 <M>m</M>。由定理 3.2.4，这又等价于{' '}
          <M>{String.raw`r(A)<m`}</M>。取否定即得“无关 <M>{String.raw`\iff r(A)=m`}</M>”。
        </p>
      </Theorem>

      <p>
        注意比较的对象是<strong>列数 <M>m</M></strong>（向量个数），不是行数 <M>n</M>（维数）。由第二章的秩的基本性质{' '}
        <M>{String.raw`r(A)\le\min\{n,m\}`}</M>，立刻得到两条常用的“免费结论”：
      </p>
      <ul>
        <li>
          <strong>向量个数超过维数必相关。</strong>若 <M>m&gt;n</M>，则 <M>{String.raw`r(A)\le n<m`}</M>，由定理 3.2.5，向量组必线性相关。特别地，
          <M>{String.raw`\mathbb{R}^3`}</M> 中任意 4 个向量必相关，<M>{String.raw`\mathbb{R}^n`}</M> 中任意{' '}
          <M>n+1</M> 个向量必相关。
        </li>
        <li>
          <strong>含零向量必相关。</strong>若某个 <M>{String.raw`\alpha_i=0`}</M>，取 <M>{String.raw`k_i=1`}</M>
          、其余系数为 0，就得到非零关系 <M>{String.raw`k_i\alpha_i=0`}</M>。用秩看也一样：零列不可能成为主元列，所以{' '}
          <M>{String.raw`r(A)\le m-1<m`}</M>。
        </li>
      </ul>
      <p>
        反过来要小心：线性相关<strong>不一定</strong>含零向量。例如 <M>{String.raw`(1,0)^{T}`}</M> 与{' '}
        <M>{String.raw`(2,0)^{T}`}</M> 成比例，相关，但两个向量都不是零向量。
      </p>

      <h4>4. 方阵的行列式判定：最快的一类题</h4>

      <p>
        当向量个数等于维数，即 <M>m=n</M> 时，<M>A</M> 是 <M>n</M> 阶方阵。由第二章“方阵满秩{' '}
        <M>{String.raw`\iff`}</M> 行列式非零”，定理 3.2.5 可以改写成：
      </p>

      <Theorem label="定理 3.2.6" title="n 个 n 维向量的行列式判定">
        <p>
          设 <M>A</M> 为 <M>n</M> 阶方阵，其列向量为 <M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M>。则
        </p>
        <Eq>{String.raw`\alpha_1,\ldots,\alpha_n\text{ 线性相关}\iff |A|=0,\qquad \alpha_1,\ldots,\alpha_n\text{ 线性无关}\iff |A|\ne0.`}</Eq>
        <p>
          <strong>证明.</strong> <M>A</M> 是 <M>n</M> 阶方阵，由定理 3.2.5，<M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M>{' '}
          线性无关 <M>{String.raw`\iff r(A)=n`}</M>；而第二章已证 <M>{String.raw`r(A)=n\iff |A|\ne0`}</M>。取否定即得相关{' '}
          <M>{String.raw`\iff|A|=0`}</M>。
        </p>
      </Theorem>

      <p>
        几个快速判断：
      </p>
      <ul>
        <li>
          <strong>两个向量：</strong>线性相关 <M>{String.raw`\iff`}</M> 一个向量是另一个的倍数（允许倍数为 0；零向量与任何向量都成比例）。这是因为若{' '}
          <M>{String.raw`k_1\alpha_1+k_2\alpha_2=0`}</M> 且 <M>k_2\ne0</M>，就有{' '}
          <M>{String.raw`\alpha_1=-(k_2/k_1)\alpha_2`}</M>（<M>k_1\ne0</M> 时）；若 <M>k_1=0</M>，则 <M>{String.raw`\alpha_1=0`}</M>。
        </li>
        <li>
          <strong>三个三维向量：</strong>线性相关 <M>{String.raw`\iff`}</M> 行列式为 0 <M>{String.raw`\iff`}</M> 三个向量共面。注意这只适用于“3 个 3 维”；<M>{String.raw`\mathbb{R}^3`}</M>{' '}
          中的 4 个向量没有 4 阶行列式可算，但由“个数超过维数”早已知道必相关。
        </li>
        <li>
          <strong>n 个 n 维向量：</strong>算 <M>n</M> 阶行列式。行列式非零，无关；行列式为零，相关。行列式为零只说明相关，<strong>不能直接读出关系系数</strong>，还要再解一次方程。
        </li>
      </ul>

      <h4>5. 从行最简形读出非零关系与表示系数</h4>

      <p>
        若 <M>{String.raw`r(A)<m`}</M>，行最简形还会把关系式直接交给我们。设 <M>A</M> 的行最简形为 <M>R</M>，主元列为{' '}
        <M>{String.raw`p_1<\cdots<p_r`}</M>，自由列为 <M>{String.raw`f_1<\cdots<f_{m-r}`}</M>。则 <M>Rx=0</M> 的第{' '}
        <M>i</M> 个非零行是
      </p>
      <Eq>{String.raw`x_{p_i}+r_{i,f_1}x_{f_1}+\cdots+r_{i,f_{m-r}}x_{f_{m-r}}=0,\qquad i=1,\ldots,r.`}</Eq>
      <p>
        因此，只要给自由变量赋值，主元变量就唯一确定：
      </p>
      <Eq>{String.raw`x_{p_i}=-\sum_{s=1}^{m-r}r_{i,f_s}x_{f_s}.`}</Eq>
      <p>
        特别地，每取一个自由变量为 1、其余自由变量为 0，就得到一组非零关系。为什么可以拿行最简形的关系当作原向量的关系？因为行变换可以写成{' '}
        <M>{String.raw`R=EA`}</M>（<M>E</M> 是可逆矩阵；§2.5 的初等矩阵已经说明这点），于是{' '}
        <M>{String.raw`Ax=0\iff EAx=0\iff Rx=0`}</M>。<strong>行变换改变的是矩阵的行，保持的是列向量之间的线性关系</strong>；所以从 <M>R</M> 读出的系数，对原来的列向量同样成立。
      </p>
      <p>
        这里顺便提醒：求列向量之间的关系时<strong>只作行变换</strong>。如果混入列变换，列向量本身和它们之间的关系都会被改变，读出的系数就不能再用到原向量组上。
      </p>
      <p>
        如果还要判断 <M>\beta</M> 能否由 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 表示，就对增广矩阵{' '}
        <M>{String.raw`[A\mid\beta]`}</M> 作行变换。若出现形如 <M>{String.raw`(0,\ldots,0\mid d)`}</M> 且{' '}
        <M>d\ne0</M> 的行，说明 <M>Ax=\beta</M> 无解；否则主元变量按行最简形读出，自由变量任取（常取 0），就得到一组表示系数。若存在自由变量，表示系数不唯一，这是 §3.2.1 已经提到过的现象。
      </p>

      <h4>6. 含参数：把每一种情况说全</h4>

      <p>
        参数题的关键是：参数取某些值时，某个主元可能变成 0，秩下降，相关/无关随之改变。做法是先把参数当作字母作行变换，尽量不除以含参数的式子；必须除时，先分出“它等于 0”和“它不等于 0”两种情况。若向量个数等于维数，也可以先算行列式并因式分解：行列式非零时无关；令行列式为 0，找出需要单独讨论的参数值，再在这些值下求秩和关系。
      </p>
      <p>
        一定要写出<strong>汇总</strong>：参数取什么值时相关、秩是多少、对应关系是什么；参数取其他值时无关。不能只解出一个特殊值就结束。
      </p>

      <Example
        label="例 3.11"
        title="三个三维向量：行列式直接判定"
        tag="基础"
        problem={
          <>
            <p>判断下列向量组的线性相关性；若相关，求一个非零线性关系式。</p>
            <p>
              （1）<M>{String.raw`\alpha_1=(2,1,-1)^{T},\ \alpha_2=(1,-3,2)^{T},\ \alpha_3=(1,-1,0)^{T}`}</M>；
            </p>
            <p>
              （2）<M>{String.raw`\beta_1=(1,2,3)^{T},\ \beta_2=(2,1,0)^{T},\ \beta_3=(4,-1,-6)^{T}`}</M>。
            </p>
          </>
        }
        idea={
          <>
            每组都是 3 个三维向量，个数等于维数，可以直接算以它们为列的行列式：非零就无关；为零就相关，再用“设某个系数为 1”解一次方程组，找出非零关系。
          </>
        }
        solution={
          <>
            <p>
              （1）令 <M>A=(\alpha_1\ \alpha_2\ \alpha_3)</M>，则
            </p>
            <Eq>{String.raw`\begin{vmatrix}2&1&1\\1&-3&-1\\-1&2&0\end{vmatrix}=2\begin{vmatrix}-3&-1\\2&0\end{vmatrix}-\begin{vmatrix}1&-1\\-1&0\end{vmatrix}+\begin{vmatrix}1&-3\\-1&2\end{vmatrix}=4+1-1=4\ne0.`}</Eq>
            <p>
              所以 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关。
            </p>
            <p>
              （2）令 <M>B=(\beta_1\ \beta_2\ \beta_3)</M>，则
            </p>
            <Eq>{String.raw`\begin{aligned}
|B|&=\begin{vmatrix}1&2&4\\2&1&-1\\3&0&-6\end{vmatrix}\\
&=1\cdot\bigl(1\cdot(-6)-(-1)\cdot0\bigr)-2\cdot\bigl(2\cdot(-6)-(-1)\cdot3\bigr)+4\cdot\bigl(2\cdot0-1\cdot3\bigr)\\
&=-6-2\cdot(-9)-12=0.
\end{aligned}`}</Eq>
            <p>
              所以 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 线性相关。为了找关系，设{' '}
              <M>{String.raw`k_1\beta_1+k_2\beta_2+\beta_3=0`}</M>。看第三个分量：
            </p>
            <Eq>{String.raw`3k_1-6=0\ \Rightarrow\ k_1=2.`}</Eq>
            <p>
              再看第二个分量：<M>{String.raw`2k_1+k_2-1=0`}</M>，代入 <M>{String.raw`k_1=2`}</M> 得{' '}
              <M>{String.raw`k_2=-3`}</M>。第一个分量给出 <M>{String.raw`2+2(-3)+4=0`}</M>，成立。因此一个非零关系是
            </p>
            <Eq>{String.raw`2\beta_1-3\beta_2+\beta_3=0.`}</Eq>
            <p>
              <strong>检验：</strong><M>{String.raw`2(1,2,3)^{T}-3(2,1,0)^{T}+(4,-1,-6)^{T}=(0,0,0)^{T}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            3 个三维向量：<M>{String.raw`|A|\ne0\iff`}</M> 线性无关，<M>{String.raw`|A|=0\iff`}</M> 线性相关。行列式为零时只得到“相关”的结论，若要关系系数，还要再解一次{' '}
            <M>{String.raw`x_1\beta_1+\cdots+x_m\beta_m=0`}</M>。
          </>
        }
        pitfall={
          <>
            不要把“行列式为零”直接当作“有零向量”；本题（2）的三个向量都不是零向量。也不要把 3 个三维向量的做法照搬到 4 个三维向量上——<M>{String.raw`\mathbb{R}^3`}</M>{' '}
            中 4 个向量根本没有 4 阶行列式。
          </>
        }
        method={
          <>
            判断 <M>n</M> 个 <M>n</M> 维向量：先算行列式；非零 → 无关；为零 → 相关。需要关系时，设一个系数为 1，解线性方程组，最后代回检验。
          </>
        }
      />

      <Example
        label="例 3.12"
        title="4 个三维向量：行变换求秩、关系与表示系数"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`\alpha_1=(1,1,2)^{T}`}</M>、<M>{String.raw`\alpha_2=(2,3,5)^{T}`}</M>、
              <M>{String.raw`\alpha_3=(3,5,8)^{T}`}</M>、<M>{String.raw`\alpha_4=(1,0,1)^{T}`}</M>。
            </p>
            <p>（1）用初等行变换判断它们的线性相关性；</p>
            <p>（2）求一个非零关系式；</p>
            <p>（3）判断 <M>\alpha_3,\alpha_4</M> 能否由 <M>\alpha_1,\alpha_2</M> 表示，若能，求出表示系数。</p>
          </>
        }
        idea={
          <>
            把四个向量按列排成 <M>3\times4</M> 矩阵 <M>A</M>。4 个三维向量必相关，但“相关”只是一个结论；秩是多少、关系是什么、其余向量怎样表示，都要从 <M>A</M>{' '}
            的行最简形读出来。行变换只改变行，不改变列向量之间的线性关系。
          </>
        }
        solution={
          <>
            <p>把向量按列排成</p>
            <Eq>{String.raw`A=(\alpha_1\ \alpha_2\ \alpha_3\ \alpha_4)=\begin{pmatrix}1&2&3&1\\1&3&5&0\\2&5&8&1\end{pmatrix}.`}</Eq>
            <p>作初等行变换：</p>
            <Eq>{String.raw`\begin{aligned}
A&=\begin{pmatrix}1&2&3&1\\1&3&5&0\\2&5&8&1\end{pmatrix}
\xrightarrow{\substack{r_2-r_1\\ r_3-2r_1}}
\begin{pmatrix}1&2&3&1\\0&1&2&-1\\0&1&2&-1\end{pmatrix}\\
&\xrightarrow{r_3-r_2}
\begin{pmatrix}1&2&3&1\\0&1&2&-1\\0&0&0&0\end{pmatrix}
\xrightarrow{r_1-2r_2}
\begin{pmatrix}1&0&-1&3\\0&1&2&-1\\0&0&0&0\end{pmatrix}.
\end{aligned}`}</Eq>
            <p>
              最后得到的矩阵是非零行有 2 行的行最简形，所以 <M>{String.raw`r(A)=2`}</M>。因为 <M>{String.raw`2<4`}</M>，由定理 3.2.5，这四个向量线性相关（也与“4&gt;3”一致）。
            </p>
            <p>
              主元列是第 1、2 列，自由列是第 3、4 列。行最简形给出的方程是
            </p>
            <Eq>{String.raw`x_1-x_3+3x_4=0,\qquad x_2+2x_3-x_4=0,`}</Eq>
            <p>
              即 <M>{String.raw`x_1=x_3-3x_4`}</M>、<M>{String.raw`x_2=-2x_3+x_4`}</M>。
            </p>
            <p>
              取 <M>{String.raw`x_3=1,\ x_4=0`}</M>，得 <M>{String.raw`x_1=1,\ x_2=-2`}</M>，所以
            </p>
            <Eq>{String.raw`\alpha_1-2\alpha_2+\alpha_3=0.`}</Eq>
            <p>
              取 <M>{String.raw`x_3=0,\ x_4=1`}</M>，得 <M>{String.raw`x_1=-3,\ x_2=1`}</M>，所以
            </p>
            <Eq>{String.raw`-3\alpha_1+\alpha_2+\alpha_4=0.`}</Eq>
            <p>
              把上面两个关系分别移项，得到
            </p>
            <Eq>{String.raw`\alpha_3=2\alpha_2-\alpha_1,\qquad \alpha_4=3\alpha_1-\alpha_2.`}</Eq>
            <p>
              这说明 <M>\alpha_3,\alpha_4</M> 都能由 <M>\alpha_1,\alpha_2</M> 表示。<M>\alpha_1,\alpha_2</M>{' '}
              本身线性无关（前两列的两个主元已经说明），所以这里的表示是“用一组无关向量表示其余向量”的典型情形；§3.3 会把它正式称为极大无关组。
            </p>
            <p>
              <strong>检验：</strong>例如 <M>{String.raw`1(1,1,2)^{T}-2(2,3,5)^{T}+(3,5,8)^{T}=(0,0,0)^{T}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            行最简形的<strong>主元列</strong>对应一组线性无关的列向量（这里就是第 1、2 列）；<strong>自由列</strong>每取一个自由变量为 1，就给出一组非零关系，也就给出其余向量用主元列表示的系数。行变换不改变列之间的线性关系。
          </>
        }
        pitfall={
          <>
            不要把行最简形 <M>R</M> 的列直接当成原来的 <M>\alpha_i</M>：行变换后列向量已经变了，但列与列之间的关系没有变。读关系时必须回到原来的编号，不能把 <M>R</M> 的列向量拿去验证{' '}
            <M>{String.raw`\alpha_1-2\alpha_2+\alpha_3=0`}</M>。
          </>
        }
        method={
          <>
            4 个（或更多）向量：列排 → 行变换化行最简形 → 数秩（<M>{String.raw`r<m`}</M> 即相关）→ 自由列赋值读出关系 → 移项得到表示系数。最后任选一个关系代回原向量检验。
          </>
        }
      />

      <Example
        label="例 3.13"
        title="含参数：只用一个主元因子分出所有情况"
        tag="含参数"
        problem={
          <>
            <p>
              设 <M>{String.raw`\alpha_1=(1,1,1)^{T}`}</M>、<M>{String.raw`\alpha_2=(1,2,3)^{T}`}</M>、
              <M>{String.raw`\alpha_3=(1,a,a+2)^{T}`}</M>。
            </p>
            <p>（1）讨论 <M>a</M> 取何值时 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性相关，何时线性无关；</p>
            <p>（2）当它们相关时，求一个非零线性关系，并把 <M>\alpha_3</M> 用 <M>\alpha_1,\alpha_2</M> 表示。</p>
          </>
        }
        idea={
          <>
            参数在第三个向量里。把三个向量按列排成矩阵，作行变换时保留 <M>a</M>；最后一行会出现含 <M>a</M> 的因子{' '}
            <M>3-a</M>。它是否为 0 决定秩是 3 还是 2，从而决定相关还是无关。先不急着代特殊值，最后统一分类。
          </>
        }
        solution={
          <>
            <p>把向量按列排成</p>
            <Eq>{String.raw`A=(\alpha_1\ \alpha_2\ \alpha_3)=\begin{pmatrix}1&1&1\\1&2&a\\1&3&a+2\end{pmatrix}.`}</Eq>
            <p>作初等行变换：</p>
            <Eq>{String.raw`A\xrightarrow{\substack{r_2-r_1\\ r_3-r_1}}
\begin{pmatrix}1&1&1\\0&1&a-1\\0&2&a+1\end{pmatrix}
\xrightarrow{r_3-2r_2}
\begin{pmatrix}1&1&1\\0&1&a-1\\0&0&3-a\end{pmatrix}.`}</Eq>
            <p>
              <strong>情况一：<M>a\ne3</M>。</strong>此时 <M>3-a\ne0</M>，三个主元都在，<M>{String.raw`r(A)=3`}</M>，所以{' '}
              <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关。
            </p>
            <p>
              <strong>情况二：<M>a=3</M>。</strong>此时最后一行变成零行，<M>{String.raw`r(A)=2<3`}</M>，所以三个向量线性相关。把{' '}
              <M>a=3</M> 代回上面的阶梯形，再作 <M>{String.raw`r_1-r_2`}</M>：
            </p>
            <Eq>{String.raw`\begin{pmatrix}1&1&1\\0&1&2\\0&0&0\end{pmatrix}
\xrightarrow{r_1-r_2}
\begin{pmatrix}1&0&-1\\0&1&2\\0&0&0\end{pmatrix}.`}</Eq>
            <p>
              令自由变量 <M>{String.raw`x_3=1`}</M>，得 <M>{String.raw`x_1=1,\ x_2=-2`}</M>，所以
            </p>
            <Eq>{String.raw`\alpha_1-2\alpha_2+\alpha_3=0,\qquad\text{即}\qquad \alpha_3=2\alpha_2-\alpha_1.`}</Eq>
            <p>
              <strong>检验：</strong><M>{String.raw`2\alpha_2-\alpha_1=2(1,2,3)^{T}-(1,1,1)^{T}=(1,3,5)^{T}`}</M>，正是{' '}
              <M>a=3</M> 时的 <M>\alpha_3</M>。
            </p>
            <p>
              <strong>结论：</strong>当 <M>a=3</M> 时，向量组线性相关，<M>{String.raw`r(A)=2`}</M>，且{' '}
              <M>{String.raw`\alpha_3=2\alpha_2-\alpha_1`}</M>；当 <M>a\ne3</M> 时，向量组线性无关，<M>{String.raw`r(A)=3`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            参数题的结论必须按参数分类：本题的分界点来自最后一个主元 <M>3-a</M>。<M>a=3</M> 时秩降为 2（不是 1），说明三个向量共面但不共线；<M>a\ne3</M> 时秩为 3。
          </>
        }
        pitfall={
          <>
            不要一开始就把 <M>a=3</M> 代入，那样会漏掉 <M>a\ne3</M> 的无关情形；也不要在行变换中随手除以 <M>a-1</M> 或{' '}
            <M>3-a</M> 而不说明它们是否为零。含参数的秩可能取多个值，要逐一写清。
          </>
        }
        method={
          <>
            含参数的相关性：列排 → 保留参数作行变换 → 看含参数的主元什么时候为 0 → 分情况定秩 → 在相关的情形继续求关系。方阵也可先算行列式因式分解，再在根处逐个讨论。
          </>
        }
      />

      <p>
        在实验 3.2 中，你可以自己添加、删除或修改向量，实时查看以它们为列的矩阵、行最简形和秩，以及实验给出的非零关系；也可以切换 2D/3D，看看共线、共面、含零向量这些“相关”的图形长什么样。试着比较“4 个三维向量”和“3 个三维向量”时秩最多能到多少。
      </p>
      <DependenceLab />

      <ExamNote title="判定题的标准书写顺序：列排 → 化阶梯形 → 看秩 → 读关系">
        <p>
          <strong>第一步：列排。</strong>写 <M>{String.raw`A=(\alpha_1\ \cdots\ \alpha_m)`}</M>，标明行数 <M>n</M>（维数）、列数{' '}
          <M>m</M>（向量个数）。不要漏掉这一步，它是后面秩与 <M>m</M> 比较的依据。
        </p>
        <p>
          <strong>第二步：化行阶梯形或行最简形。</strong>只作行变换，秩就是非零行数。由定理 3.2.5 下结论：<M>{String.raw`r(A)<m`}</M> 相关，<M>{String.raw`r(A)=m`}</M> 无关。若是 <M>n</M> 个 <M>n</M> 维向量，也可以直接算行列式。
        </p>
        <p>
          <strong>第三步：读关系或表示。</strong>若相关，自由变量逐个取 1、其余取 0，由行最简形解出主元变量，得到非零关系。若要表示 <M>\beta</M>，就对 <M>{String.raw`[A\mid\beta]`}</M>{' '}
          作行变换：无解则不能表示；有解则读出一组系数，并注意自由变量会导致表示不唯一。
        </p>
        <p>
          <strong>第四步：含参数。</strong>保留参数化阶梯形，找出使主元为 0 的参数值，分情况写秩、相关性和关系；最后把答案汇总成一句“当……时……；当……时……”。
        </p>
        <p>
          <strong>特别提醒：</strong><M>{String.raw`r(A)=m`}</M> 是“列满秩（无关）”的判据；不要把它和 <M>{String.raw`r(A)=n`}</M>（行满秩）混为一谈。前者说明向量个数等于秩，后者说明维数等于秩，含义不同。
        </p>
      </ExamNote>

      <Pitfall title="判定相关性的四个混淆">
        <ul>
          <li>
            <strong>“相关”不等于“有零向量”。</strong>含零向量必相关，但相关组可以没有零向量，例如{' '}
            <M>{String.raw`(1,0)^{T},(2,0)^{T}`}</M>。
          </li>
          <li>
            <strong>行列式只适用于“n 个 n 维向量”。</strong>4 个三维向量不能算 4 阶行列式，2 个三维向量也不能用 3 阶行列式判断；此时用秩判定。
          </li>
          <li>
            <strong>求列向量关系只作行变换。</strong>行变换保持列之间的关系；混入列变换会改变列向量及其关系，读出的系数就不再适用于原向量组。
          </li>
          <li>
            <strong>不要把“秩 = 向量个数”与“秩 = 维数”混淆。</strong><M>{String.raw`r(A)=m`}</M> 表示相关/无关判定中的“满列秩”；<M>{String.raw`r(A)=n`}</M>{' '}
            只是说秩等于维数，不能单独作为无关的判据（例如 4 个三维向量的秩可以等于 3，但它们必相关）。
          </li>
        </ul>
      </Pitfall>

      <h3>四、正交向量组</h3>

      <p>
        线性相关关心“有没有多余”，而<strong>正交</strong>关心“方向是否互不干扰”。两个向量垂直时，它们的内积为零；一组向量两两垂直时，每个方向上的分量互不混杂。这样的一组向量不但一定线性无关，还能让“用这组向量表示另一个向量”变成逐方向做内积除法。下面先把内积、长度、夹角和正交的定义搭起来，再证明正交向量组的线性无关性，最后介绍把任意无关向量组“掰正”的方法——施密特正交化。
      </p>

      <h4>1. 内积：把方向关系变成一个数</h4>

      <Definition label="定义 3.2.5" title="实向量的内积">
        <p>
          设 <M>{String.raw`\alpha=(a_1,\ldots,a_n)^{T}`}</M>、<M>{String.raw`\beta=(b_1,\ldots,b_n)^{T}\in\mathbb{R}^n`}</M>。称
        </p>
        <Eq>{String.raw`(\alpha,\beta)=\alpha^{T}\beta=a_1b_1+a_2b_2+\cdots+a_nb_n`}</Eq>
        <p>
          为 <M>\alpha</M> 与 <M>\beta</M> 的<strong>内积</strong>（也叫点积），有时也记作 <M>{String.raw`\alpha\cdot\beta`}</M>。内积是一个<strong>实数</strong>，不是向量。
        </p>
      </Definition>

      <p>
        例如在 <M>{String.raw`\mathbb{R}^3`}</M> 中，<M>{String.raw`(1,2,-2)^{T}`}</M> 与{' '}
        <M>{String.raw`(2,-1,1)^{T}`}</M> 的内积是 <M>{String.raw`1\cdot2+2\cdot(-1)+(-2)\cdot1=-2`}</M>。注意内积只对同维向量有意义。
      </p>
      <p>
        由定义逐分量验证，对任意 <M>{String.raw`\alpha,\beta,\gamma\in\mathbb{R}^n`}</M> 和 <M>{String.raw`k\in\mathbb{R}`}</M>，内积满足：
      </p>
      <ol className="steps">
        <li>
          <strong>对称性：</strong><M>{String.raw`(\alpha,\beta)=(\beta,\alpha)`}</M>；
        </li>
        <li>
          <strong>对第一个位置线性：</strong><M>{String.raw`(k\alpha,\beta)=k(\alpha,\beta)`}</M>，<M>{String.raw`(\alpha+\beta,\gamma)=(\alpha,\gamma)+(\beta,\gamma)`}</M>；结合对称性，对第二个位置也线性；
        </li>
        <li>
          <strong>正定性：</strong><M>{String.raw`(\alpha,\alpha)\ge0`}</M>，且 <M>{String.raw`(\alpha,\alpha)=0\iff\alpha=0`}</M>；
        </li>
        <li>
          <strong>与零向量：</strong><M>{String.raw`(0,\beta)=0`}</M>。
        </li>
      </ol>
      <p>
        这里的“线性”是指：内积对两个位置分别满足加法和数乘的分配规律；但内积的结果是数，不要把内积和矩阵乘法里的“列乘行”混在一起。
      </p>

      <h4>2. 长度、单位向量与夹角</h4>

      <Definition label="定义 3.2.6" title="长度与单位向量">
        <p>
          设 <M>{String.raw`\alpha=(a_1,\ldots,a_n)^{T}\in\mathbb{R}^n`}</M>。称
        </p>
        <Eq>{String.raw`\|\alpha\|=\sqrt{(\alpha,\alpha)}=\sqrt{a_1^2+a_2^2+\cdots+a_n^2}`}</Eq>
        <p>
          为 <M>\alpha</M> 的<strong>长度</strong>（或范数）。长度是 <M>\alpha</M> 到原点的距离。由定义可得{' '}
          <M>{String.raw`\|\alpha\|\ge0`}</M>，<M>{String.raw`\|\alpha\|=0\iff\alpha=0`}</M>，以及{' '}
          <M>{String.raw`\|k\alpha\|=|k|\,\|\alpha\|`}</M>。长度为 1 的向量称为<strong>单位向量</strong>；若{' '}
          <M>\alpha\ne0</M>，则 <M>{String.raw`\alpha/\|\alpha\|`}</M> 是与 <M>\alpha</M> 同方向的单位向量，这个过程称为<strong>单位化</strong>。
        </p>
      </Definition>

      <Insight title="为什么夹角公式里的余弦不会超过 1">
        <p>
          在定义夹角之前，要保证 <M>{String.raw`\dfrac{(\alpha,\beta)}{\|\alpha\|\,\|\beta\|}`}</M> 落在{' '}
          <M>{String.raw`[-1,1]`}</M> 内。这正是柯西–施瓦茨不等式：
        </p>
        <Eq>{String.raw`|(\alpha,\beta)|\le\|\alpha\|\,\|\beta\|.`}</Eq>
        <p>
          若 <M>\beta=0</M>，两边都是 0。若 <M>\beta\ne0</M>，对任意实数 <M>t</M> 有
        </p>
        <Eq>{String.raw`0\le\|\alpha-t\beta\|^2=\|\alpha\|^2-2t(\alpha,\beta)+t^2\|\beta\|^2.`}</Eq>
        <p>
          取 <M>{String.raw`t=\dfrac{(\alpha,\beta)}{\|\beta\|^2}`}</M>，代入并整理，得到
        </p>
        <Eq>{String.raw`0\le\|\alpha\|^2-\frac{(\alpha,\beta)^2}{\|\beta\|^2}\quad\Longrightarrow\quad(\alpha,\beta)^2\le\|\alpha\|^2\|\beta\|^2,`}</Eq>
        <p>
          开方即得不等式。等号成立当且仅当 <M>\alpha</M> 与 <M>\beta</M> 共线（即其中一个可由另一个线性表示）。
        </p>
      </Insight>

      <Definition label="定义 3.2.7" title="夹角与正交">
        <p>
          设 <M>{String.raw`\alpha,\beta\in\mathbb{R}^n`}</M>。若 <M>{String.raw`(\alpha,\beta)=0`}</M>，称{' '}
          <M>\alpha</M> 与 <M>\beta</M> <strong>正交</strong>，记作 <M>{String.raw`\alpha\perp\beta`}</M>。
        </p>
        <p>
          当 <M>\alpha,\beta</M> 都非零时，由柯西–施瓦茨不等式，{' '}
          <M>{String.raw`\cos\theta=\dfrac{(\alpha,\beta)}{\|\alpha\|\,\|\beta\|}`}</M> 在{' '}
          <M>{String.raw`[-1,1]`}</M> 中。称满足该式的 <M>{String.raw`\theta\in[0,\pi]`}</M> 为{' '}
          <M>\alpha</M> 与 <M>\beta</M> 的<strong>夹角</strong>。当 <M>{String.raw`(\alpha,\beta)=0`}</M> 时，<M>{String.raw`\theta=\pi/2`}</M>，即正交。
        </p>
        <p>
          按内积定义，零向量与任意向量都正交，即 <M>{String.raw`(0,\beta)=0`}</M>；但零向量没有方向，所以<strong>不定义零向量的夹角</strong>。计算夹角时，先确认两个向量都非零。
        </p>
      </Definition>

      <p>
        内积的符号还告诉我们夹角是锐角还是钝角：非零向量 <M>\alpha,\beta</M> 满足{' '}
        <M>{String.raw`(\alpha,\beta)>0`}</M> 时夹角为锐角，<M>{String.raw`(\alpha,\beta)<0`}</M> 时为钝角，等于 0 时为直角。这比直接求反三角函数更快。
      </p>

      <h4>3. 正交向量组必线性无关</h4>

      <Definition label="定义 3.2.8" title="正交向量组与标准正交基">
        <p>
          （1）一组<strong>两两正交的非零向量</strong> <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 称为一个<strong>正交向量组</strong>，即{' '}
          <M>{String.raw`(\alpha_i,\alpha_j)=0`}</M> 对一切 <M>i\ne j</M> 成立，且每个 <M>{String.raw`\alpha_i\ne0`}</M>。
        </p>
        <p>
          （2）若正交向量组中每个向量的长度都为 1，即 <M>{String.raw`\|\alpha_i\|=1`}</M>，则称为<strong>标准正交向量组</strong>。
        </p>
        <p>
          （3）<M>{String.raw`\mathbb{R}^n`}</M> 中的 <M>n</M> 个两两正交的单位向量称为 <M>{String.raw`\mathbb{R}^n`}</M>{' '}
          的一组<strong>标准正交基</strong>（基的严格定义见 §3.4；这里先把它理解为两两正交、长度为 1 的 <M>n</M> 个向量）。
        </p>
      </Definition>

      <p>
        定义中“非零”两个字很重要。零向量虽然与所有向量正交，但一旦放进向量组就会使整个组线性相关，失去“独立方向”的意义；所以正交向量组、正交基里的向量一律要求非零。
      </p>

      <Theorem label="定理 3.2.7" title="正交向量组必线性无关">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 是两两正交的非零向量，则它们线性无关。
        </p>
        <p>
          <strong>证明.</strong> 设数 <M>{String.raw`c_1,\ldots,c_m`}</M> 使
        </p>
        <Eq>{String.raw`c_1\alpha_1+c_2\alpha_2+\cdots+c_m\alpha_m=0.`}</Eq>
        <p>
          与任意一个 <M>{String.raw`\alpha_j`}</M> 作内积。右边 <M>(0,\alpha_j)=0</M>；左边利用线性性展开，再利用两两正交（<M>i\ne j</M> 时{' '}
          <M>{String.raw`(\alpha_i,\alpha_j)=0`}</M>），只剩一项：
        </p>
        <Eq>{String.raw`0=(c_1\alpha_1+\cdots+c_m\alpha_m,\alpha_j)=c_j(\alpha_j,\alpha_j)=c_j\|\alpha_j\|^2.`}</Eq>
        <p>
          因为 <M>{String.raw`\alpha_j\ne0`}</M>，有 <M>{String.raw`\|\alpha_j\|^2>0`}</M>，所以 <M>{String.raw`c_j=0`}</M>。对{' '}
          <M>{String.raw`j=1,\ldots,m`}</M> 都成立，故所有系数全为 0，向量组线性无关。
        </p>
      </Theorem>

      <p>
        逆命题不成立：线性无关的向量组不一定两两正交。例如在 <M>{String.raw`\mathbb{R}^2`}</M> 中，{' '}
        <M>{String.raw`(1,0)^{T}`}</M> 与 <M>{String.raw`(1,1)^{T}`}</M> 线性无关（不成比例），但内积为 1，并不正交。所以“正交”是比“线性无关”更强的条件。
      </p>

      <h4>4. 正交基下的坐标公式：内积的直接好处</h4>

      <p>
        若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 两两正交且都非零，那么用它们表示一个向量时，系数可以逐个求出来，不需要解联立方程。
      </p>

      <Theorem label="定理 3.2.8" title="正交向量组下的系数公式">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 两两正交且都非零，且
        </p>
        <Eq>{String.raw`\beta=c_1\alpha_1+c_2\alpha_2+\cdots+c_m\alpha_m.`}</Eq>
        <p>则</p>
        <Eq>{String.raw`c_i=\frac{(\beta,\alpha_i)}{(\alpha_i,\alpha_i)},\qquad i=1,\ldots,m.`}</Eq>
        <p>
          特别地，若 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 还是标准正交向量组（每个 <M>{String.raw`\|\alpha_i\|=1`}</M>），则{' '}
          <M>{String.raw`c_i=(\beta,\alpha_i)`}</M>。
        </p>
        <p>
          <strong>证明.</strong> 用 <M>{String.raw`\alpha_j`}</M> 与等式两边作内积：
        </p>
        <Eq>{String.raw`(\beta,\alpha_j)=\sum_{i=1}^{m}c_i(\alpha_i,\alpha_j)=c_j(\alpha_j,\alpha_j),`}</Eq>
        <p>
          因为 <M>i\ne j</M> 时 <M>{String.raw`(\alpha_i,\alpha_j)=0`}</M>。又 <M>{String.raw`(\alpha_j,\alpha_j)>0`}</M>，所以{' '}
          <M>{String.raw`c_j=(\beta,\alpha_j)/(\alpha_j,\alpha_j)`}</M>。
        </p>
      </Theorem>

      <p>
        如果 <M>{String.raw`\alpha_1,\ldots,\alpha_n`}</M> 是 <M>{String.raw`\mathbb{R}^n`}</M> 的一组标准正交基，那么任意{' '}
        <M>{String.raw`\beta\in\mathbb{R}^n`}</M> 都可以唯一地写成
      </p>
      <Eq>{String.raw`\beta=(\beta,\alpha_1)\alpha_1+(\beta,\alpha_2)\alpha_2+\cdots+(\beta,\alpha_n)\alpha_n,`}</Eq>
      <p>
        系数向量 <M>{String.raw`((\beta,\alpha_1),\ldots,(\beta,\alpha_n))`}</M> 就是 <M>\beta</M> 在这组基下的坐标。这正是 §3.4 要系统展开的“坐标”；在正交基下，坐标计算就是做内积，这是正交带来的最大便利。
      </p>

      <h4>5. 施密特正交化与单位化</h4>

      <p>
        如果给定的向量组线性无关，但不两两正交，我们可以“用已有的方向修正新的向量”。先保留 <M>{String.raw`\alpha_1`}</M>；对{' '}
        <M>{String.raw`\alpha_2`}</M>，减去它在 <M>{String.raw`\alpha_1`}</M> 方向上的投影，剩下的部分就垂直于{' '}
        <M>{String.raw`\alpha_1`}</M>；对 <M>{String.raw`\alpha_3`}</M>，减去它在已经得到的两个正交方向上的投影，剩下的部分就垂直于前两个方向。如此继续，就得到一组两两正交的向量。这就是<strong>施密特（Gram–Schmidt）正交化</strong>。
      </p>

      <Theorem label="定理 3.2.9" title="施密特正交化">
        <p>
          设 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关。令
        </p>
        <Eq>{String.raw`u_1=\alpha_1,`}</Eq>
        <Eq>{String.raw`u_k=\alpha_k-\sum_{i=1}^{k-1}\frac{(\alpha_k,u_i)}{(u_i,u_i)}u_i,\qquad k=2,\ldots,m.`}</Eq>
        <p>
          则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`u_1,\ldots,u_m`}</M> 两两正交且都非零；
          </li>
          <li>
            令 <M>{String.raw`e_i=u_i/\|u_i\|`}</M>（<M>{String.raw`i=1,\ldots,m`}</M>），则{' '}
            <M>{String.raw`e_1,\ldots,e_m`}</M> 是标准正交向量组；
          </li>
          <li>
            对每个 <M>{String.raw`k=1,\ldots,m`}</M>，<M>{String.raw`u_1,\ldots,u_k`}</M> 与{' '}
            <M>{String.raw`\alpha_1,\ldots,\alpha_k`}</M> 可以互相线性表示，特别地它们张成同一组方向。
          </li>
        </ol>
        <p>
          <strong>证明.</strong> 先证正交性。对 <M>k</M> 归纳：<M>{String.raw`u_1=\alpha_1`}</M>，结论显然。设{' '}
          <M>{String.raw`u_1,\ldots,u_{k-1}`}</M> 已经两两正交。对任意 <M>j&lt;k</M>，由公式
        </p>
        <Eq>{String.raw`(u_k,u_j)=(\alpha_k,u_j)-\sum_{i=1}^{k-1}\frac{(\alpha_k,u_i)}{(u_i,u_i)}(u_i,u_j).`}</Eq>
        <p>
          当 <M>i\ne j</M> 时 <M>{String.raw`(u_i,u_j)=0`}</M>，所以求和只剩 <M>i=j</M> 这一项：
        </p>
        <Eq>{String.raw`(u_k,u_j)=(\alpha_k,u_j)-\frac{(\alpha_k,u_j)}{(u_j,u_j)}(u_j,u_j)=0.`}</Eq>
        <p>
          因此 <M>u_k</M> 与所有 <M>{String.raw`u_j\ (j<k)`}</M> 正交，归纳完成。
        </p>
        <p>
          再证非零性与“表示等价”。由公式，每个 <M>u_k</M> 都是 <M>{String.raw`\alpha_1,\ldots,\alpha_k`}</M> 的线性组合；反过来，由{' '}
          <M>{String.raw`\alpha_k=u_k+\sum_{i<k}\frac{(\alpha_k,u_i)}{(u_i,u_i)}u_i`}</M>，每个 <M>{String.raw`\alpha_k`}</M>{' '}
          也是 <M>{String.raw`u_1,\ldots,u_k`}</M> 的线性组合。所以对每个 <M>k</M>，两组向量可以互相线性表示。若某个{' '}
          <M>u_k=0</M>，则 <M>\alpha_k</M> 可由 <M>{String.raw`\alpha_1,\ldots,\alpha_{k-1}`}</M> 表示，与{' '}
          <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关矛盾。因此每个 <M>u_k</M> 都非零。
        </p>
        <p>
          最后，<M>{String.raw`e_i=u_i/\|u_i\|`}</M> 只是把每个 <M>u_i</M> 乘上正数 <M>{String.raw`1/\|u_i\|`}</M>，不会破坏两两正交；每个 <M>e_i</M>{' '}
          的长度都是 1。证毕。
        </p>
      </Theorem>

      <p>
        计算时可以检查：若某一步出现 <M>u_k=0</M>，说明原来的向量组线性相关（<M>\alpha_k</M> 已经能被前面的向量表示），这正是“正交化过程能检测相关性”的体现。对线性无关的输入，每一步的 <M>u_k</M>{' '}
        都非零，分母 <M>{String.raw`(u_i,u_i)`}</M> 也不会为零。注意施密特正交化的结果与向量的排列顺序有关：换一个顺序，得到的正交组一般不同，但每个前缀张成的空间不变。
      </p>

      <Example
        label="例 3.14"
        title="内积、长度、夹角与正交基下的坐标"
        tag="基础"
        problem={
          <>
            <p>
              设 <M>{String.raw`\alpha=(1,2,2)^{T}`}</M>、<M>{String.raw`\beta=(2,1,-2)^{T}`}</M>、
              <M>{String.raw`\gamma=(2,-2,1)^{T}`}</M>、<M>{String.raw`\delta=(1,0,-1)^{T}`}</M>。
            </p>
            <p>（1）求 <M>{String.raw`(\alpha,\beta),(\alpha,\gamma),(\beta,\gamma)`}</M> 以及 <M>{String.raw`\|\alpha\|,\|\beta\|,\|\gamma\|`}</M>，判断 <M>\alpha,\beta,\gamma</M> 是否两两正交，并写出单位化后的向量；</p>
            <p>（2）求 <M>\alpha</M> 与 <M>\delta</M> 的夹角余弦，并判断夹角是锐角还是钝角；</p>
            <p>（3）用正交组 <M>{String.raw`\{\alpha,\beta,\gamma\}`}</M> 的系数公式，求 <M>{String.raw`e=(1,0,0)^{T}`}</M> 的系数 <M>{String.raw`c_1,c_2,c_3`}</M>，使 <M>{String.raw`e=c_1\alpha+c_2\beta+c_3\gamma`}</M>。</p>
          </>
        }
        idea={
          <>
            （1）两两正交只需要内积为 0；长度用 <M>{String.raw`\|\alpha\|=\sqrt{(\alpha,\alpha)}`}</M>。（2）夹角用余弦公式，符号决定锐角或钝角。（3）若表示存在，定理 3.2.8 说系数只能是{' '}
            <M>{String.raw`c_i=(e,\alpha_i)/(\alpha_i,\alpha_i)`}</M>；算出后代回检查。
          </>
        }
        solution={
          <>
            <p><strong>（1）</strong>计算内积：</p>
            <Eq>{String.raw`(\alpha,\beta)=1\cdot2+2\cdot1+2\cdot(-2)=0,`}</Eq>
            <Eq>{String.raw`(\alpha,\gamma)=1\cdot2+2\cdot(-2)+2\cdot1=0,`}</Eq>
            <Eq>{String.raw`(\beta,\gamma)=2\cdot2+1\cdot(-2)+(-2)\cdot1=0.`}</Eq>
            <p>
              所以 <M>\alpha,\beta,\gamma</M> 两两正交。又
            </p>
            <Eq>{String.raw`\|\alpha\|=\|\beta\|=\|\gamma\|=\sqrt{1^2+2^2+2^2}=3,`}</Eq>
            <p>
              它们都非零，由定理 3.2.7 线性无关；它们都是长度 3 的正交向量。单位化后得到
            </p>
            <Eq>{String.raw`\frac{\alpha}{3}=\left(\frac13,\frac23,\frac23\right)^{T},\quad
\frac{\beta}{3}=\left(\frac23,\frac13,-\frac23\right)^{T},\quad
\frac{\gamma}{3}=\left(\frac23,-\frac23,\frac13\right)^{T}.`}</Eq>
            <p>
              这是 <M>{String.raw`\mathbb{R}^3`}</M> 的一组标准正交基（§3.4 将正式定义基）。
            </p>
            <p><strong>（2）</strong></p>
            <Eq>{String.raw`(\alpha,\delta)=1\cdot1+2\cdot0+2\cdot(-1)=-1,\qquad
\|\alpha\|=3,\quad \|\delta\|=\sqrt{1^2+0^2+(-1)^2}=\sqrt2.`}</Eq>
            <p>
              因此
            </p>
            <Eq>{String.raw`\cos\theta=\frac{(\alpha,\delta)}{\|\alpha\|\,\|\delta\|}=\frac{-1}{3\sqrt2}=-\frac{\sqrt2}{6}.`}</Eq>
            <p>
              所以 <M>{String.raw`\theta=\arccos(-\sqrt2/6)`}</M>。因为余弦为负，<M>{String.raw`\theta\in(\pi/2,\pi)`}</M>，夹角是钝角。
            </p>
            <p><strong>（3）</strong>若 <M>{String.raw`e=c_1\alpha+c_2\beta+c_3\gamma`}</M>，由定理 3.2.8，</p>
            <Eq>{String.raw`c_1=\frac{(e,\alpha)}{(\alpha,\alpha)}=\frac{1}{9},\qquad
c_2=\frac{(e,\beta)}{(\beta,\beta)}=\frac{2}{9},\qquad
c_3=\frac{(e,\gamma)}{(\gamma,\gamma)}=\frac{2}{9}.`}</Eq>
            <p>于是</p>
            <Eq>{String.raw`e=\frac19\alpha+\frac29\beta+\frac29\gamma.`}</Eq>
            <p>
              <strong>检验：</strong>{' '}
              <M>{String.raw`\frac19(1,2,2)^{T}+\frac29(2,1,-2)^{T}+\frac29(2,-2,1)^{T}=\left(\frac{1+4+4}{9},\frac{2+2-4}{9},\frac{2-4+2}{9}\right)^{T}=(1,0,0)^{T}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            正交判断只算内积是否为 0；长度是 <M>{String.raw`\sqrt{(\alpha,\alpha)}`}</M>；夹角余弦需要两个非零向量。正交基下的系数用内积除以自身长度平方，标准正交基下更简单，直接用内积。
          </>
        }
        pitfall={
          <>
            不要把长度算成各分量之和；<M>{String.raw`\|(1,2,2)^{T}\|=3`}</M>，不是 <M>5</M>。夹角公式的分母是两个长度之积，不要漏掉 <M>\|\alpha\|</M> 或 <M>\|\delta\|</M>。正交基系数公式的分母是{' '}
            <M>{String.raw`(\alpha_i,\alpha_i)`}</M>；若基只是正交而非单位，不能省略这个分母。
          </>
        }
        method={
          <>
            看到内积、长度、夹角，先检查向量是否为零；判断正交只做内积。看到“在正交基下的坐标”，用 <M>{String.raw`c_i=(\beta,\alpha_i)/(\alpha_i,\alpha_i)`}</M>，算完代回原式检验。
          </>
        }
      />

      <p>
        图 3.5 用具体的二维例子把施密特正交化的第一步画了出来：把 <M>v</M> 减去它在 <M>u</M> 上的投影，剩下的余量正好垂直于 <M>u</M>；再把两条正交向量分别单位化，就得到一组标准正交向量。
      </p>

      <Figure
        label="图 3.5"
        caption={
          <>
            正交投影与施密特正交化。取 <M>{String.raw`u=(3,1)`}</M>、<M>{String.raw`v=(1,3)`}</M>，则 <M>v</M> 在{' '}
            <M>u</M> 上的投影为{' '}
            <M>{String.raw`p=\frac{(v,u)}{(u,u)}u=\frac{6}{10}u=\frac35(3,1)=\left(\frac95,\frac35\right)`}</M>，
            余量{' '}
            <M>{String.raw`v-p=\left(-\frac45,\frac{12}{5}\right)`}</M> 与 <M>u</M> 正交（图中用直角符号标出）。把 <M>u</M>{' '}
            与 <M>{String.raw`v-p`}</M> 各自单位化，就得到标准正交组{' '}
            <M>{String.raw`e_1=\frac{(3,1)}{\sqrt{10}}`}</M>、<M>{String.raw`e_2=\frac{(-1,3)}{\sqrt{10}}`}</M>。窄屏可左右滑动查看完整图。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 3.5 正交投影与施密特正交化（窄屏可左右滑动）">
          <OrthogonalProjectionFigure />
        </div>
      </Figure>

      <Example
        label="例 3.15"
        title="施密特正交化：三个向量、单位化与坐标"
        tag="考试风格"
        problem={
          <>
            <p>
              设 <M>{String.raw`\alpha_1=(1,1,1)^{T}`}</M>、<M>{String.raw`\alpha_2=(1,0,1)^{T}`}</M>、
              <M>{String.raw`\alpha_3=(1,1,0)^{T}`}</M>。
            </p>
            <p>（1）用施密特正交化求正交向量组 <M>{String.raw`u_1,u_2,u_3`}</M>；</p>
            <p>（2）把它们单位化，得到标准正交向量组 <M>{String.raw`e_1,e_2,e_3`}</M>；</p>
            <p>（3）求 <M>{String.raw`\beta=(1,2,3)^{T}`}</M> 在标准正交基 <M>{String.raw`e_1,e_2,e_3`}</M> 下的坐标。</p>
          </>
        }
        idea={
          <>
            按公式逐步来：<M>{String.raw`u_1=\alpha_1`}</M>，<M>{String.raw`u_2`}</M> 减去在 <M>{String.raw`u_1`}</M>{' '}
            上的投影，<M>{String.raw`u_3`}</M> 减去在 <M>{String.raw`u_1,u_2`}</M> 上的两个投影。每个投影的系数是“内积 / 分母自身内积”。最后每个 <M>{String.raw`u_i`}</M>{' '}
            除以自己的长度；标准正交基下的坐标就是与各基向量的内积。
          </>
        }
        solution={
          <>
            <p><strong>（1）</strong>先取</p>
            <Eq>{String.raw`u_1=\alpha_1=(1,1,1)^{T}.`}</Eq>
            <p>
              对 <M>{String.raw`\alpha_2`}</M>，<M>{String.raw`(\alpha_2,u_1)=1+0+1=2`}</M>，<M>{String.raw`(u_1,u_1)=3`}</M>，所以
            </p>
            <Eq>{String.raw`u_2=\alpha_2-\frac{2}{3}u_1=(1,0,1)^{T}-\frac{2}{3}(1,1,1)^{T}=\frac13(1,-2,1)^{T}.`}</Eq>
            <p>
              对 <M>{String.raw`\alpha_3`}</M>，先算{' '}
              <M>{String.raw`(\alpha_3,u_1)=1+1+0=2`}</M>、<M>{String.raw`(\alpha_3,u_2)=\frac13-\frac23+0=-\frac13`}</M>，又{' '}
              <M>{String.raw`(u_1,u_1)=3`}</M>、<M>{String.raw`(u_2,u_2)=\frac19+\frac49+\frac19=\frac23`}</M>，所以
            </p>
            <Eq>{String.raw`\begin{aligned}
u_3&=\alpha_3-\frac{2}{3}u_1-\frac{-1/3}{2/3}u_2\\
&=\alpha_3-\frac{2}{3}u_1+\frac12u_2\\
&=(1,1,0)^{T}-\left(\frac23,\frac23,\frac23\right)^{T}+\left(\frac16,-\frac13,\frac16\right)^{T}\\
&=\left(\frac12,0,-\frac12\right)^{T}.
\end{aligned}`}</Eq>
            <p>
              检查：<M>{String.raw`(u_1,u_2)=0`}</M>、<M>{String.raw`(u_1,u_3)=0`}</M>、<M>{String.raw`(u_2,u_3)=0`}</M>，确实两两正交。
            </p>
            <p><strong>（2）</strong>分别求长度：</p>
            <Eq>{String.raw`\|u_1\|=\sqrt3,\qquad \|u_2\|=\sqrt{\frac23}=\frac{\sqrt6}{3},\qquad \|u_3\|=\sqrt{\frac12}=\frac{\sqrt2}{2}.`}</Eq>
            <p>单位化得</p>
            <Eq>{String.raw`e_1=\frac{u_1}{\|u_1\|}=\frac{1}{\sqrt3}(1,1,1)^{T},\qquad
e_2=\frac{u_2}{\|u_2\|}=\frac{1}{\sqrt6}(1,-2,1)^{T},`}</Eq>
            <Eq>{String.raw`e_3=\frac{u_3}{\|u_3\|}=\frac{1}{\sqrt2}(1,0,-1)^{T}.`}</Eq>
            <p><strong>（3）</strong>因为 <M>{String.raw`e_1,e_2,e_3`}</M> 是标准正交基，由定理 3.2.8，</p>
            <Eq>{String.raw`c_1=(\beta,e_1)=\frac{1+2+3}{\sqrt3}=\frac{6}{\sqrt3}=2\sqrt3,`}</Eq>
            <Eq>{String.raw`c_2=(\beta,e_2)=\frac{1-4+3}{\sqrt6}=0,`}</Eq>
            <Eq>{String.raw`c_3=(\beta,e_3)=\frac{1+0-3}{\sqrt2}=-\frac{2}{\sqrt2}=-\sqrt2.`}</Eq>
            <p>
              所以 <M>\beta</M> 在标准正交基 <M>{String.raw`e_1,e_2,e_3`}</M> 下的坐标是{' '}
              <M>{String.raw`(2\sqrt3,\ 0,\ -\sqrt2)^{T}`}</M>，即
            </p>
            <Eq>{String.raw`\beta=2\sqrt3\,e_1-\sqrt2\,e_3.`}</Eq>
            <p>
              <strong>检验：</strong><M>{String.raw`2\sqrt3\,e_1=2(1,1,1)^{T}=(2,2,2)^{T}`}</M>，{' '}
              <M>{String.raw`-\sqrt2\,e_3=-(1,0,-1)^{T}=(-1,0,1)^{T}`}</M>，两者相加正是{' '}
              <M>{String.raw`(1,2,3)^{T}=\beta`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            施密特正交化时，<M>{String.raw`u_k`}</M> 要减去在<strong>所有</strong>已得 <M>{String.raw`u_i`}</M>{' '}
            上的投影；每个系数的分母是 <M>{String.raw`(u_i,u_i)`}</M>。<M>{String.raw`u_k`}</M> 正交后，再逐个除以自身长度，才是标准正交组。最后用内积求坐标，代回检验。
          </>
        }
        pitfall={
          <>
            算 <M>{String.raw`u_2`}</M> 时只减去了 <M>{String.raw`u_1`}</M> 的投影，算 <M>{String.raw`u_3`}</M> 时不能再漏掉 <M>{String.raw`u_2`}</M>；单位化时每个向量除以自己的长度，不能用同一个数。若直接报出 <M>{String.raw`e_2=(1,-2,1)^{T}`}</M>{' '}
            而没有除以 <M>\sqrt6</M>，长度就不是 1。
          </>
        }
        method={
          <>
            三向量正交化：<M>{String.raw`u_1=\alpha_1`}</M> → <M>{String.raw`u_2`}</M> 减 <M>{String.raw`u_1`}</M> 的投影 → <M>{String.raw`u_3`}</M> 减{' '}
            <M>{String.raw`u_1,u_2`}</M> 的投影 → 检查内积 → 逐个单位化 → 标准正交基下坐标用内积。每一步都写清分子分母。
          </>
        }
      />

      <p>
        在实验 3.3 中，你可以编辑向量，实时查看它们的内积、长度、夹角和是否正交，并逐步观察施密特正交化中的投影、余量与单位化结果；切换 2D/3D 后，还可以看看一组已经正交的向量、共线的向量分别会发生什么。
      </p>
      <OrthogonalLab />

      <ExamNote title="正交与施密特正交化：计算和检查的顺序">
        <p>
          <strong>判断正交：</strong>先确认每个向量非零，再检查两两内积是否为 0；若要判断标准正交，还要检查每个向量的长度是否等于 1。正交向量组必线性无关（定理 3.2.7），但线性无关不一定正交，两个方向不能混用。
        </p>
        <p>
          <strong>坐标公式：</strong>正交基下 <M>{String.raw`c_i=(\beta,\alpha_i)/(\alpha_i,\alpha_i)`}</M>；标准正交基下 <M>{String.raw`c_i=(\beta,\alpha_i)`}</M>。注意 <M>\beta</M> 必须是该组向量的线性组合；如果是整组基，这一点自动满足。零向量与任何向量正交，但不能作为正交向量组或正交基的成员。
        </p>
        <p>
          <strong>施密特正交化：</strong>先检查 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 线性无关；按{' '}
          <M>{String.raw`u_k=\alpha_k-\sum_{i<k}\frac{(\alpha_k,u_i)}{(u_i,u_i)}u_i`}</M>{' '}
          逐步计算（<M>u_1=\alpha_1</M>）。若某一步出现 <M>u_k=0</M>，说明原组相关，不能继续得到一组正交基。最后逐个单位化，并检查两两内积为 0、长度为 1。
        </p>
        <p>
          <strong>书写规范：</strong>正交化时写出每个系数（内积除以长度平方），不要直接跳到结果；单位化时写清每个 <M>{String.raw`u_i`}</M> 的长度；最后写一句“经检验两两正交且长度为 1”。夹角题要注意范围 <M>{String.raw`\theta\in[0,\pi]`}</M>，用余弦符号判断锐角或钝角。
        </p>
      </ExamNote>

      <Pitfall title="正交化里的常见错误">
        <ul>
          <li>
            <strong>把零向量放进正交向量组。</strong>零向量与所有向量正交，但含零向量的向量组必线性相关，不能作为正交基；定义正交向量组时就要求每个向量非零。
          </li>
          <li>
            <strong>正交化公式的分母写错。</strong>投影系数是 <M>{String.raw`(\alpha_k,u_i)/(u_i,u_i)`}</M>；因为{' '}
            <M>{String.raw`(u_i,u_i)=\|u_i\|^2`}</M>，分母是长度<strong>平方</strong>，不是长度。只有对标准正交向量，才可以把分母省掉。
          </li>
          <li>
            <strong>单位化用同一个数去除所有向量。</strong>每个向量要除以自己的长度；<M>{String.raw`e_i=u_i/\|u_i\|`}</M>。正交化保持的是两两垂直，单位化保持的是方向、把长度变成 1。
          </li>
          <li>
            <strong>把“施密特正交化”与“线性相关”混在一起。</strong>若原组无关，每一步 <M>{String.raw`u_k`}</M> 都非零；若某一步得到零向量，原组其实相关。正交化的结果一般不再是原来的向量，不能把 <M>{String.raw`u_i`}</M> 当成 <M>{String.raw`\alpha_i`}</M>。
          </li>
        </ul>
      </Pitfall>

      <Connection label="这些内容接下来会连到哪里">
        <p>
          本节的秩判定会直接用于 §3.3：矩阵的行最简形中，主元列对应的原向量组就是一个极大无关组，其余列由它们表示；秩的性质也会帮助证明“行秩 = 列秩”。这里证明的 “<M>Ax=0</M> 有非零解 <M>{String.raw`\iff`}</M> 有自由变量” 是第四章线性方程组解的结构的起点。正交向量组与施密特正交化则是 §3.4 正交基、坐标公式的准备：在正交基下，坐标就是内积除以长度的平方；§3.4 会把“基、维数、坐标”完整定义并给出算法。到了第五章，把一组标准正交基按列排成矩阵 <M>Q</M>，就有{' '}
          <M>{String.raw`Q^{T}Q=E`}</M>，这类矩阵会用于实对称矩阵的正交对角化；本节暂不展开。
        </p>
      </Connection>

      <KeyTakeaway
        title="§3.2.3–§3.2.4 带走这六点"
        points={[
          <>
            把向量<strong>按列</strong>排成 <M>{String.raw`A=(\alpha_1\ \cdots\ \alpha_m)`}</M>，则 <M>{String.raw`Ax=x_1\alpha_1+\cdots+x_m\alpha_m`}</M>。因此相关{' '}
            <M>{String.raw`\iff Ax=0`}</M> 有非零解 <M>{String.raw`\iff r(A)<m`}</M>；无关 <M>{String.raw`\iff r(A)=m`}</M>。
          </>,
          <>
            <M>{String.raw`r(A)\le\min\{n,m\}`}</M>：向量个数超过维数必相关，含零向量必相关。但相关不一定含零向量。<M>n</M> 个 <M>n</M> 维向量用行列式：<M>{String.raw`|A|=0\iff`}</M> 相关，<M>{String.raw`|A|\ne0\iff`}</M> 无关。
          </>,
          <>
            行最简形中，主元列 + 自由列直接给出关系：自由变量逐个取 1，解主元变量。求表示系数用增广矩阵 <M>{String.raw`[A\mid\beta]`}</M>。只作行变换；行变换保持列之间的线性关系。
          </>,
          <>
            内积 <M>{String.raw`(\alpha,\beta)=\alpha^{T}\beta`}</M>；长度 <M>{String.raw`\|\alpha\|=\sqrt{(\alpha,\alpha)}`}</M>；夹角余弦是 <M>{String.raw`(\alpha,\beta)/(\|\alpha\|\,\|\beta\|)`}</M>；正交 <M>{String.raw`\iff(\alpha,\beta)=0`}</M>。
          </>,
          <>
            两两正交的<strong>非零</strong>向量组必线性无关；证明方法是“用组内向量作内积”。反之不成立。零向量与任意向量正交，但不能放进正交向量组或正交基。
          </>,
          <>
            施密特正交化：<M>{String.raw`u_1=\alpha_1`}</M>，<M>{String.raw`u_k=\alpha_k-\sum_{i<k}\frac{(\alpha_k,u_i)}{(u_i,u_i)}u_i`}</M>，再逐向量单位化。正交基下坐标{' '}
            <M>{String.raw`c_i=(\beta,\alpha_i)/(\alpha_i,\alpha_i)`}</M>，标准正交基下 <M>{String.raw`c_i=(\beta,\alpha_i)`}</M>。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §3.2.3–§3.2.4"
        title="相关性判定与正交化：五道题检查“会不会读关系、会不会正交化”"
        intro="答案与解析在提交后出现。第 1 题查秩判据，第 2 题是含参数的秩，第 3 题做一步施密特正交化并填矩阵，第 4 题注意多选，第 5 题用关系系数验证。"
        questions={questions}
      />
    </>
  );
}
