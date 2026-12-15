import { VectorRankFlowFigure } from '@/components/figures/ch3-s3-vector-rank';
import { MaxIndependentLab } from '@/components/interactive/MaxIndependentLab';
import { VectorRankLab } from '@/components/interactive/VectorRankLab';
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
/*  随堂检验 · §3.3                                                    */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch3-s3-q1',
    type: 'single',
    layer: 'L1',
    tag: '相关与极大无关组',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(2,-1,1)^{T}`}</M>，<M>{String.raw`\alpha_2=(1,2,0)^{T}`}</M>，
        <M>{String.raw`\alpha_3=(3,1,1)^{T}`}</M>。下列结论正确的是（　）。
      </>
    ),
    options: [
      <>
        <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，秩为 3。
      </>,
      <>
        <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>，该向量组线性相关，秩为 2。
      </>,
      <>
        <M>{String.raw`\alpha_3=2\alpha_1-\alpha_2`}</M>，该向量组线性相关，秩为 2。
      </>,
      <>
        该向量组含零向量，所以线性相关，秩为 1。
      </>,
    ],
    correct: 1,
    explanation: (
      <>
        <p>
          直接观察：<M>{String.raw`\alpha_1+\alpha_2=(2,-1,1)^{T}+(1,2,0)^{T}=(3,1,1)^{T}=\alpha_3`}</M>，所以这个向量组线性相关。
        </p>
        <p>
          但 <M>{String.raw`\alpha_1,\alpha_2`}</M> 的分量不成比例，故线性无关。于是最多只能保留 2 个无关向量，秩为 2。
          实际上其中任意两个向量都线性无关，所以任取两个都能成为一个极大无关组——这正说明极大无关组不唯一，但个数相同。
        </p>
      </>
    ),
    pitfall: (
      <>
        不要因为“这里有 3 个向量”就认为秩为 3；向量个数多并不妨碍其中出现线性关系。也不能把“线性相关”等同于“含零向量”或“秩为 0”。
      </>
    ),
  },
  {
    id: 'ch3-s3-q2',
    type: 'numeric',
    layer: 'L2',
    tag: '求秩',
    prompt: (
      <>
        求向量组 <M>{String.raw`\alpha_1=(1,0,2)^{T}`}</M>，<M>{String.raw`\alpha_2=(0,1,-1)^{T}`}</M>，
        <M>{String.raw`\alpha_3=(2,3,1)^{T}`}</M>，<M>{String.raw`\alpha_4=(1,-2,4)^{T}`}</M> 的秩（填整数）。
      </>
    ),
    answer: 2,
    placeholder: '填整数',
    prefix: <M>{String.raw`r=`}</M>,
    answerNote: <>2</>,
    explanation: (
      <>
        <p>按列排成矩阵，只作初等行变换：</p>
        <Eq>{String.raw`\begin{pmatrix}1&0&2&1\\0&1&3&-2\\2&-1&1&4\end{pmatrix}
\xrightarrow{r_3-2r_1}\begin{pmatrix}1&0&2&1\\0&1&3&-2\\0&-1&-3&2\end{pmatrix}
\xrightarrow{r_3+r_2}\begin{pmatrix}1&0&2&1\\0&1&3&-2\\0&0&0&0\end{pmatrix}.`}</Eq>
        <p>
          行最简形有 2 个主元列（第 1、2 列），所以秩为 2。也可直接观察：
          <M>{String.raw`\alpha_3=2\alpha_1+3\alpha_2`}</M>，<M>{String.raw`\alpha_4=\alpha_1-2\alpha_2`}</M>，
          而 <M>{String.raw`\alpha_1,\alpha_2`}</M> 线性无关。
        </p>
      </>
    ),
    pitfall: (
      <>
        原矩阵有 3 个非零行，但第 3 行是前两行的线性组合；<strong>只能数行阶梯形的非零行</strong>（主元个数），不能直接数原矩阵的非零行。
      </>
    ),
  },
  {
    id: 'ch3-s3-q3',
    type: 'multiple',
    layer: 'L2',
    tag: '行秩与列秩',
    prompt: (
      <>
        设 <M>A</M> 为 <M>{String.raw`3\times5`}</M> 矩阵，且 <M>{String.raw`r(A)=2`}</M>。下列说法正确的是（多选）：
      </>
    ),
    options: [
      <>A 的行秩为 2。</>,
      <>A 的列秩为 2。</>,
      <>A 的行向量组中任意两个向量都线性无关。</>,
      <>A 的列向量组中必有两个向量线性无关。</>,
      <>
        <M>{String.raw`r(A^{T})=2`}</M>。
      </>,
    ],
    correct: [0, 1, 3, 4],
    answerNote: <>A、B、D、E（C 错）</>,
    explanation: (
      <>
        <p>
          由定理 3.3.4，行秩 = 列秩 = <M>{String.raw`r(A)=2`}</M>，所以 A、B 正确。转置不改变秩，<M>{String.raw`r(A^{T})=r(A)=2`}</M>，E 正确。
        </p>
        <p>
          列秩为 2 意味着列向量组中存在 2 个线性无关的向量（极大无关组含 2 个），故 D 正确。C 错在“任意”：
          例如取一个 3×5 矩阵，前两行成比例、第三行取另一个方向，它的行秩仍可能是 2，但前两行并不线性无关。
        </p>
      </>
    ),
    pitfall: (
      <>
        列秩为 2 只能说“<strong>存在</strong> 2 个无关的列”，不能推出“<strong>任意</strong> 2 列都无关”。注意量词。
      </>
    ),
  },
  {
    id: 'ch3-s3-q4',
    type: 'boolean',
    layer: 'L2',
    tag: '初等行变换与列关系',
    prompt: (
      <>
        对矩阵 <M>A</M> 作初等行变换得到 <M>B</M>，可能把 <M>A</M> 中线性相关的列向量组变成 <M>B</M> 中线性无关的列向量组。
      </>
    ),
    answer: false,
    trueLabel: '正确',
    falseLabel: '错误',
    explanation: (
      <>
        <p>
          初等行变换相当于左乘一个可逆矩阵 <M>P</M>（若干个初等矩阵的乘积），所以 <M>B=PA</M>。对任意系数 <M>x</M>，
        </p>
        <Eq>{String.raw`Ax=0\iff PAx=0\iff Bx=0.`}</Eq>
        <p>
          因此 <M>A</M> 的列向量之间的线性关系与 <M>B</M> 完全相同：一组列在 <M>A</M> 中相关，当且仅当对应的列在 <M>B</M> 中相关。
          行变换会改变列向量本身的数值，但不改变列之间的线性关系，也不改变列秩。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“列向量变了”误认为“列之间的线性关系变了”。正因列关系不变，我们才可以把矩阵化成行最简形后再读取主元列。
      </>
    ),
  },
  {
    id: 'ch3-s3-q5',
    type: 'numeric',
    layer: 'L3',
    tag: '含参数',
    prompt: (
      <>
        设向量组 <M>{String.raw`\alpha_1=(1,1,2)^{T}`}</M>，<M>{String.raw`\alpha_2=(2,0,1)^{T}`}</M>，
        <M>{String.raw`\alpha_3=(3,1,a)^{T}`}</M>。若该向量组的秩为 2，则 <M>a=</M>（填数值）。
      </>
    ),
    answer: 3,
    placeholder: '填数值',
    prefix: <M>{String.raw`a=`}</M>,
    answerNote: <>3</>,
    explanation: (
      <>
        <p>
          这是 3 个三维向量。按列排成 3 阶矩阵，其行列式为
        </p>
        <Eq>{String.raw`\begin{vmatrix}1&2&3\\1&0&1\\2&1&a\end{vmatrix}
=1(0\cdot a-1)-2(1\cdot a-2)+3(1-0)=6-2a.`}</Eq>
        <p>
          秩小于 3 当且仅当行列式为 0，即 <M>a=3</M>。此时 <M>{String.raw`\alpha_1,\alpha_2`}</M> 线性无关（分量不成比例），
          所以秩恰为 2；若 <M>{String.raw`a\ne3`}</M>，行列式非零，秩为 3。
        </p>
      </>
    ),
    pitfall: (
      <>
        行列式等于 0 只说明秩小于 3，还要确认秩确实是 2（不是 0 或 1）。此外“用行列式判定相关”只对 <strong>n 个 n 维向量</strong> 适用，不要套到个数不等于维数的向量组上。
      </>
    ),
  },
  {
    id: 'ch3-s3-q6',
    type: 'matrix',
    layer: 'L3',
    tag: '极大无关组与表示系数',
    prompt: (
      <>
        设 <M>{String.raw`\alpha_1=(2,1,0)^{T}`}</M>，<M>{String.raw`\alpha_2=(1,-1,2)^{T}`}</M>，
        <M>{String.raw`\alpha_3=(3,0,2)^{T}`}</M>，<M>{String.raw`\alpha_4=(5,1,2)^{T}`}</M>。
        已知 <M>{String.raw`\{\alpha_1,\alpha_2\}`}</M> 是它的一个极大无关组。将 <M>{String.raw`\alpha_4`}</M> 用
        <M>{String.raw`\alpha_1,\alpha_2`}</M> 线性表示：
        <M>{String.raw`\alpha_4=k_1\alpha_1+k_2\alpha_2`}</M>，把系数列向量
        <M>{String.raw`(k_1,k_2)^{T}`}</M> 填入下面的 2×1 矩阵。
      </>
    ),
    rows: 2,
    cols: 1,
    answer: [[2], [1]],
    prefix: <M>{String.raw`\begin{pmatrix}k_1\\k_2\end{pmatrix}=`}</M>,
    explanation: (
      <>
        <p>
          直接解：<M>{String.raw`2\alpha_1+\alpha_2=2(2,1,0)^{T}+(1,-1,2)^{T}=(5,1,2)^{T}=\alpha_4`}</M>，所以
          <M>{String.raw`k_1=2,\ k_2=1`}</M>，填 <M>{String.raw`\begin{pmatrix}2\\1\end{pmatrix}`}</M>。
        </p>
        <p>
          也可以把增广矩阵 <M>{String.raw`(\alpha_1\ \alpha_2\mid\alpha_4)`}</M> 化为行最简形；由于
          <M>{String.raw`\alpha_1,\alpha_2`}</M> 线性无关，表示系数是唯一的。顺便可见 <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        系数顺序必须按题目给出的 <M>{String.raw`\alpha_1,\alpha_2`}</M> 排列；写成 <M>{String.raw`(1,2)^{T}`}</M> 对应的是
        <M>{String.raw`\alpha_1+2\alpha_2`}</M>，不是本题的 <M>{String.raw`\alpha_4`}</M>。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 3                                                          */
/* ------------------------------------------------------------------ */

export function Section3() {
  return (
    <>
      <BigQuestion>
        一组向量里，最多能留下多少个“互不冗余”的向量？为什么留下这样一组，就足以代表原来的整组？
        如果留下的方式不止一种，它们的个数会不会不同？
      </BigQuestion>

      <p className="lead">
        §3.2 已经回答了“有没有冗余”：线性相关，或者线性无关。这一节把“冗余”进一步<strong>数</strong>出来。
        一个向量组的<strong>秩</strong>，就是最多能从中保留下来的、互不冗余的向量个数；它也是矩阵的秩在向量组语言下的真面目。
      </p>

      <p>
        先看一个不依赖具体数字的场景。取线性无关的 <M>{String.raw`\alpha_1,\alpha_2`}</M>，令
        <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>，再取一个不能由 <M>{String.raw`\alpha_1,\alpha_2`}</M> 线性表示的{' '}
        <M>{String.raw`\alpha_4`}</M>。四个向量中，<M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性相关，因为其中一个是另外两个的和。
        但删去 <M>{String.raw`\alpha_1`}</M>、<M>{String.raw`\alpha_2`}</M>、<M>{String.raw`\alpha_3`}</M> 中的任意一个，剩下三个向量都能表示原来的四个，并且仍然线性无关。
        于是“留下谁”不唯一，可是“留下几个”都是 3。这个稳定的“3”，就是这一节要定义的秩。
      </p>

      <h3>一、向量组的极大线性无关组与秩</h3>

      <h4>1. 极大线性无关组</h4>

      <p>
        若一个向量组中有些向量能被其余向量线性表示，它们就没有带来新的“独立方向”。把这些可以删去的向量尽量删掉，剩下的向量组就是下面要定义的对象。
      </p>

      <Definition label="定义 3.3.1" title="极大线性无关组">
        <p>
          设 <M>{String.raw`A\colon\alpha_1,\alpha_2,\ldots,\alpha_m`}</M> 是一个向量组。若 <M>A</M> 的一个部分组{' '}
          <M>{String.raw`\alpha_{i_1},\alpha_{i_2},\ldots,\alpha_{i_r}`}</M> 满足：
        </p>
        <ol className="steps">
          <li>它线性无关；</li>
          <li>
            把 <M>A</M> 中其余任一向量添入（若还有的话），所得向量组都线性相关，
          </li>
        </ol>
        <p>
          则称它是 <M>A</M> 的一个<strong>极大线性无关组</strong>（简称<strong>极大无关组</strong>）。
        </p>
        <p>
          这里“极大”是“不能再扩大”：在保持线性无关的前提下，已经不能再从 <M>A</M> 中添加任何向量。
        </p>
      </Definition>

      <p>
        极大无关组有一个更“好用”的等价说法：
      </p>
      <div className="callout callout--teal">
        <p>
          <strong>极大无关组 ⇔ 它线性无关，且原组中的每个向量都能由它线性表示。</strong>
        </p>
      </div>
      <p>
        证明只需要 §3.2.2 的一条性质。若部分组 <M>S</M> 是极大无关组，任取原组中的向量 <M>{String.raw`\alpha`}</M>：如果{' '}
        <M>{String.raw`\alpha\in S`}</M>，它当然可由 <M>S</M> 表示；如果 <M>{String.raw`\alpha\notin S`}</M>，由极大性，
        <M>{String.raw`S\cup\{\alpha\}`}</M> 线性相关，而 <M>S</M> 本身线性无关，于是 <M>{String.raw`\alpha`}</M> 可由 <M>S</M> 线性表示。
        反过来，若 <M>S</M> 能表示 <M>A</M> 中的每个向量，那么添入 <M>A</M> 中任何向量后仍可由 <M>S</M> 表示，所得向量组必线性相关，所以 <M>S</M> 不能再扩大。
      </p>

      <p>
        当 <M>A</M> 中所有向量都是零向量时，空组（不含任何向量的组）线性无关，且再添入任何零向量都会线性相关，因此空组就是它的极大无关组。
      </p>

      <h4>2. 向量组的秩</h4>

      <p>
        一个向量组可能有很多个极大无关组（开头那个例子就有三个）。在把它们称为“秩”之前，必须先确认：不同极大无关组含有的向量个数总是相同。
        下面的引理和定理就完成这件事。
      </p>

      <Theorem label="引理 3.3.1" title="表示引理">
        <p>
          若向量组 <M>{String.raw`B\colon\beta_1,\ldots,\beta_s`}</M> 可由向量组 <M>{String.raw`A\colon\alpha_1,\ldots,\alpha_r`}</M> 线性表示，且{' '}
          <M>B</M> 线性无关，则 <M>{String.raw`s\le r`}</M>。
        </p>
        <p>
          <strong>证明：</strong>设
        </p>
        <Eq>{String.raw`\beta_j=\sum_{i=1}^{r}c_{ij}\alpha_i\qquad (j=1,\ldots,s).`}</Eq>
        <p>
          若 <M>{String.raw`s>r`}</M>，令 <M>{String.raw`\gamma_j=(c_{1j},c_{2j},\ldots,c_{rj})^{T}\in\mathbb{R}^{r}`}</M>。
          向量个数 <M>s</M> 大于维数 <M>r</M>，由 §3.2.3 知 <M>{String.raw`\gamma_1,\ldots,\gamma_s`}</M> 线性相关，
          所以存在不全为零的 <M>{String.raw`x_1,\ldots,x_s`}</M>，使
          <M>{String.raw`\sum_{j=1}^{s}x_j\gamma_j=0`}</M>。写成分量就是
          <M>{String.raw`\sum_{j=1}^{s}c_{ij}x_j=0`}</M>（<M>{String.raw`i=1,\ldots,r`}</M>）。于是
        </p>
        <Eq>{String.raw`\sum_{j=1}^{s}x_j\beta_j
=\sum_{j=1}^{s}x_j\sum_{i=1}^{r}c_{ij}\alpha_i
=\sum_{i=1}^{r}\Bigl(\sum_{j=1}^{s}c_{ij}x_j\Bigr)\alpha_i=0.`}</Eq>
        <p>
          这与 <M>{String.raw`\beta_1,\ldots,\beta_s`}</M> 线性无关矛盾（因为 <M>{String.raw`x_j`}</M> 不全为零）。故 <M>{String.raw`s\le r`}</M>。
        </p>
      </Theorem>

      <Theorem label="定理 3.3.1" title="极大无关组的存在、个数与等价性">
        <p>设 <M>A</M> 是有限向量组。则：</p>
        <ol className="steps">
          <li><M>A</M> 必有极大无关组；</li>
          <li><M>A</M> 的任意两个极大无关组所含向量的个数相同；</li>
          <li><M>A</M> 的任意一个极大无关组都与 <M>A</M> 等价。</li>
        </ol>
        <p>
          <strong>证明：</strong>
        </p>
        <p>
          <strong>（1）存在性。</strong>考察 <M>A</M> 的所有线性无关的部分组，其中选取一个含向量个数最多的（这样的部分组存在：空组总是线性无关，而且候选只有有限多个）。
          如果还能从 <M>A</M> 中添入一个向量而保持线性无关，就得到一个含向量更多的无关部分组，与“个数最多”矛盾。因此这个部分组是极大无关组。
        </p>
        <p>
          <strong>（2）个数相同。</strong>设 <M>S,T</M> 是 <M>A</M> 的任意两个极大无关组。因为 <M>S</M> 是极大无关组，由上面的等价说法，<M>T</M> 中每个向量都能由 <M>S</M> 线性表示；又 <M>T</M> 线性无关，由引理 3.3.1 得
          <M>{String.raw`|T|\le |S|`}</M>。交换 <M>S,T</M> 的角色同理得 <M>{String.raw`|S|\le |T|`}</M>，所以 <M>{String.raw`|S|=|T|`}</M>。
        </p>
        <p>
          <strong>（3）与原组等价。</strong>由极大无关组的等价说法，<M>S</M> 的每个向量可由 <M>A</M> 中含有的 <M>S</M> 本身表示（每个向量表示自己），而 <M>A</M> 的每个向量可由 <M>S</M> 表示，所以 <M>S</M> 与 <M>A</M> 可以互相线性表示，即等价。
        </p>
        <p>
          以上证明只用到 §3.2.2–§3.2.3 的结论与引理 3.3.1，没有用到后面关于行秩、列秩的结论。
        </p>
      </Theorem>

      <Definition label="定义 3.3.2" title="向量组的秩">
        <p>
          向量组 <M>{String.raw`A\colon\alpha_1,\ldots,\alpha_m`}</M> 的极大无关组所含向量的个数，称为 <M>A</M> 的<strong>秩</strong>，记作
          <M>{String.raw`r(\alpha_1,\ldots,\alpha_m)`}</M>。
        </p>
        <p>
          只含零向量的向量组，规定其极大无关组为空组，秩为 0。由定理 3.3.1，这个数与极大无关组的选取无关。
        </p>
        <p>
          这里暂且把 <M>{String.raw`r(\alpha_1,\ldots,\alpha_m)`}</M> 写在向量组上；到 §3.3.2 会证明，它正好等于以这些向量为列（或行）排成的矩阵的秩。
        </p>
      </Definition>

      <Insight title="“极大”不等于“唯一”">
        <p>
          定理 3.3.1 只保证不同极大无关组的<strong>个数相同</strong>，并不保证它们是同一组向量。开头那个 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3=\alpha_1+\alpha_2,\alpha_4`}</M> 的例子中，
          <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_4\}`}</M>、<M>{String.raw`\{\alpha_1,\alpha_3,\alpha_4\}`}</M>、<M>{String.raw`\{\alpha_2,\alpha_3,\alpha_4\}`}</M> 都是极大无关组。
        </p>
        <p>
          逻辑上，“极大”是“按包含关系不能再扩大”，“最大”是“在所有无关组中个数最多”。对有限向量组，两者的差别被定理 3.3.1 消除了：每个极大无关组同时也是个数最多的。
          但“极大无关组本身不唯一”这一点始终要记住。
        </p>
      </Insight>

      <h4>3. 秩的基本性质</h4>

      <Theorem label="定理 3.3.2" title="向量组秩的性质">
        <p>
          设 <M>A</M> 与 <M>B</M> 是向量组。则：
        </p>
        <ol className="steps">
          <li>
            若 <M>B</M> 可由 <M>A</M> 线性表示，则 <M>{String.raw`r(B)\le r(A)`}</M>（即 <M>B</M> 的秩不超过 <M>A</M> 的秩）；
          </li>
          <li>
            <M>A</M> 的任意一个部分组的秩都不超过 <M>A</M> 的秩；
          </li>
          <li>
            若 <M>A</M> 与 <M>B</M> 等价，则 <M>{String.raw`r(A)=r(B)`}</M>；反之不成立；
          </li>
          <li>
            <M>A</M> 的秩不超过 <M>A</M> 中向量的个数；若 <M>A</M> 是 <M>{String.raw`\mathbb{R}^{n}`}</M> 中的向量组，则其秩不超过 <M>n</M>。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>
        </p>
        <p>
          <strong>（1）</strong>设 <M>{String.raw`S_A,S_B`}</M> 分别是 <M>A,B</M> 的极大无关组。因为 <M>B</M> 可由 <M>A</M> 表示，而 <M>A</M> 可由 <M>{String.raw`S_A`}</M> 表示，所以 <M>B</M> 可由 <M>{String.raw`S_A`}</M> 表示，进而 <M>{String.raw`S_B`}</M> 可由 <M>{String.raw`S_A`}</M> 表示。
          <M>{String.raw`S_B`}</M> 线性无关，由引理 3.3.1，<M>{String.raw`r(B)=|S_B|\le |S_A|=r(A)`}</M>。
        </p>
        <p>
          <strong>（2）</strong><M>A</M> 的部分组中的向量都属于 <M>A</M>，所以该部分组可由 <M>A</M> 线性表示。由（1），它的秩不超过 <M>{String.raw`r(A)`}</M>。
        </p>
        <p>
          <strong>（3）</strong>若 <M>A</M> 与 <M>B</M> 等价，则 <M>B</M> 可由 <M>A</M> 表示，<M>A</M> 也可由 <M>B</M> 表示，分别用（1）得两个相反的不等式，故秩相等。
        </p>
        <p>
          反之不成立。例如在 <M>{String.raw`\mathbb{R}^{2}`}</M> 中，<M>{String.raw`A\colon\alpha_1=(1,0)^{T}`}</M> 与 <M>{String.raw`B\colon\beta_1=(0,1)^{T}`}</M> 的秩都为 1，
          但 <M>{String.raw`\alpha_1`}</M> 不能由 <M>{String.raw`\beta_1`}</M> 线性表示，<M>{String.raw`\beta_1`}</M> 也不能由 <M>{String.raw`\alpha_1`}</M> 表示，所以两者不等价。
        </p>
        <p>
          <strong>（4）</strong>极大无关组是 <M>A</M> 的一个部分组，所含向量个数当然不超过 <M>A</M> 的向量总数。若 <M>A</M> 在 <M>{String.raw`\mathbb{R}^{n}`}</M> 中，由 §3.2.3，任何 <M>{String.raw`n+1`}</M> 个向量都线性相关，因此极大无关组至多含 <M>n</M> 个向量。
          另外，若 <M>{String.raw`r(A)=0`}</M>，则任何单个非零向量都会给出一个线性无关的部分组，与秩为 0 矛盾，所以 <M>A</M> 中每个向量都必须是零向量；反之，零向量组的秩由定义规定为 0。
        </p>
      </Theorem>

      <h4>4. 求法：按列排成矩阵，找主元列</h4>

      <p>
        知道了定义，接下来要能算。问题是：矩阵化为行最简形后，列向量本身变了，为什么还能用来找<strong>原来</strong>的极大无关组？
        关键在于：初等行变换改变的是列向量本身，不改变列向量之间的线性关系。
      </p>

      <Theorem label="引理 3.3.2" title="初等行变换不改变列向量间的线性关系">
        <p>
          设 <M>A</M> 经初等行变换化为 <M>B</M>，<M>A</M> 的列向量为 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M>，<M>B</M> 的列向量为{' '}
          <M>{String.raw`\beta_1,\ldots,\beta_m`}</M>。则对任意 <M>{String.raw`x_1,\ldots,x_m`}</M>，
        </p>
        <Eq>{String.raw`x_1\alpha_1+\cdots+x_m\alpha_m=0
\iff
x_1\beta_1+\cdots+x_m\beta_m=0.`}</Eq>
        <p>
          <strong>证明：</strong>由 §2.5，一次初等行变换相当于在左边乘一个可逆的初等矩阵。若一共作了若干次初等行变换，则存在可逆矩阵 <M>P</M>（初等矩阵的乘积），使
          <M>B=PA</M>。对任意 <M>{String.raw`x\in\mathbb{R}^{m}`}</M>，<M>Ax=0</M> 当且仅当 <M>PAx=0</M>，也就是 <M>Bx=0</M>，即 <M>{String.raw`Ax=0\iff Bx=0`}</M>。
          这正是上面用分量写出的等价关系。把不需要的系数取为 0，可知对任意一部分列，线性关系也完全一致。
        </p>
        <p>
          因此，行变换前后的列向量组有<strong>完全相同的线性关系</strong>：哪些列线性无关、哪些列能由哪些列表示、表示系数是多少，都不会改变。
        </p>
      </Theorem>

      <Theorem label="定理 3.3.3" title="用行最简形的主元列求极大无关组">
        <p>
          设向量组 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 按列排成 <M>{String.raw`n\times m`}</M> 矩阵{' '}
          <M>{String.raw`A=(\alpha_1,\ldots,\alpha_m)`}</M>。对 <M>A</M> <strong>只作初等行变换</strong>化为行最简形 <M>R</M>，设 <M>R</M> 的主元列标号为{' '}
          <M>{String.raw`j_1<j_2<\cdots<j_r`}</M>。则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`\alpha_{j_1},\ldots,\alpha_{j_r}`}</M> 是原向量组的一个极大无关组；
          </li>
          <li>
            <M>{String.raw`r(\alpha_1,\ldots,\alpha_m)=r`}</M>（主元列的个数）；
          </li>
          <li>
            若 <M>R</M> 的第 <M>j</M> 列的前 <M>r</M> 个分量为 <M>{String.raw`c_1,\ldots,c_r`}</M>（第 <M>r</M> 行以下全为 0），则
            <M>{String.raw`\alpha_j=c_1\alpha_{j_1}+\cdots+c_r\alpha_{j_r}`}</M>。特别地，若第 <M>j</M> 列是自由列，<M>{String.raw`c_1,\ldots,c_r`}</M> 就是 <M>R</M> 中该列前 <M>r</M> 个元素。
          </li>
        </ol>
        <p>
          <strong>证明：</strong>由引理 3.3.2，<M>A</M> 与 <M>R</M> 的列向量有完全相同的线性关系。先把目光放在 <M>R</M> 上。
        </p>
        <p>
          <M>R</M> 的 <M>r</M> 个主元列正好是 <M>{String.raw`e_1=(1,0,\ldots,0)^{T},\ldots,e_r=(0,\ldots,0,1,0,\ldots,0)^{T}`}</M>（前 <M>r</M> 个位置为标准单位向量），它们线性无关。
          <M>R</M> 的第 <M>r+1</M> 行以下全是零，因此 <M>R</M> 的任意一列都可写成 <M>{String.raw`(c_1,\ldots,c_r,0,\ldots,0)^{T}`}</M>，从而
        </p>
        <Eq>{String.raw`(c_1,\ldots,c_r,0,\ldots,0)^{T}=c_1e_1+\cdots+c_re_r,`}</Eq>
        <p>
          即 <M>R</M> 的每一列都能由主元列线性表示。所以 <M>R</M> 的主元列是 <M>R</M> 的列向量组的一个极大无关组（由前面的等价说法），个数为 <M>r</M>。
        </p>
        <p>
          再由引理 3.3.2，把同样的关系搬回 <M>A</M>：原向量组中对应标号的 <M>{String.raw`\alpha_{j_1},\ldots,\alpha_{j_r}`}</M> 线性无关，且每个 <M>{String.raw`\alpha_j`}</M> 都能由它们线性表示，表示系数就是 <M>R</M> 第 <M>j</M> 列前 <M>r</M> 个分量。于是它们构成原向量组的一个极大无关组，原向量组的秩为 <M>r</M>。
        </p>
      </Theorem>

      <p>
        把上面的证明整理成固定操作，就是求向量组秩与极大无关组的标准流程：
      </p>
      <ol className="steps">
        <li>
          <strong>按列排矩阵：</strong>把 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 依次作为矩阵的列，得到 <M>{String.raw`A=(\alpha_1,\ldots,\alpha_m)`}</M>。
        </li>
        <li>
          <strong>只作初等行变换：</strong>把 <M>A</M> 化为行最简形 <M>R</M>（至少化为行阶梯形，数主元）。
        </li>
        <li>
          <strong>找主元列标号：</strong>若 <M>R</M> 的主元列为第 <M>{String.raw`j_1,\ldots,j_r`}</M> 列，则原向量组中{' '}
          <M>{String.raw`\alpha_{j_1},\ldots,\alpha_{j_r}`}</M> 构成一个极大无关组，秩为 <M>r</M>。
        </li>
        <li>
          <strong>读表示系数：</strong>对每个自由列 <M>j</M>，把 <M>R</M> 第 <M>j</M> 列前 <M>r</M> 个分量 <M>{String.raw`c_1,\ldots,c_r`}</M> 读出来，写成{' '}
          <M>{String.raw`\alpha_j=c_1\alpha_{j_1}+\cdots+c_r\alpha_{j_r}`}</M>。
        </li>
        <li>
          <strong>回代核对：</strong>把得到的系数代回原向量，至少检查一个等式。
        </li>
      </ol>
      <p>
        这里的列标号 <M>{String.raw`j_1,\ldots,j_r`}</M> 是<strong>原矩阵的列标号</strong>，极大无关组必须从原组中取对应的向量；<M>R</M> 中的列向量只是“坐标”，不是原向量。另外，求极大无关组对应列标号时必须只用<strong>行变换</strong>；列变换会打乱列的位置，无法再直接对应原组。
      </p>

      <Example
        label="例 3.16"
        title="按列排矩阵：求极大无关组并表示其余向量"
        tag="基础"
        problem={
          <>
            <p>
              求向量组
            </p>
            <Eq>{String.raw`\alpha_1=(1,1,0)^{T},\quad
\alpha_2=(1,0,1)^{T},\quad
\alpha_3=(1,2,-1)^{T},\quad
\alpha_4=(0,1,1)^{T},\quad
\alpha_5=(3,0,1)^{T}`}</Eq>
            <p>
              的秩和一个极大无关组，并把其余向量用该极大无关组线性表示。
            </p>
          </>
        }
        idea={
          <>
            按列排成 <M>{String.raw`3\times5`}</M> 矩阵，只作初等行变换化行最简形。主元列标号决定极大无关组；自由列的前 3 个分量就是表示系数。
            不要把行最简形的第 1、2、4 列当作原向量。
          </>
        }
        solution={
          <>
            <p>按列排矩阵并作初等行变换：</p>
            <Eq>{String.raw`\begin{aligned}
A&=\begin{pmatrix}1&1&1&0&3\\1&0&2&1&0\\0&1&-1&1&1\end{pmatrix}
\xrightarrow{r_2-r_1}\begin{pmatrix}1&1&1&0&3\\0&-1&1&1&-3\\0&1&-1&1&1\end{pmatrix}\\
&\xrightarrow{r_2\leftarrow -r_2}\begin{pmatrix}1&1&1&0&3\\0&1&-1&-1&3\\0&1&-1&1&1\end{pmatrix}
\xrightarrow{r_3-r_2}\begin{pmatrix}1&1&1&0&3\\0&1&-1&-1&3\\0&0&0&2&-2\end{pmatrix}\\
&\xrightarrow{r_3\leftarrow \frac12r_3}\begin{pmatrix}1&1&1&0&3\\0&1&-1&-1&3\\0&0&0&1&-1\end{pmatrix}
\xrightarrow{\substack{r_1\leftarrow r_1-r_2\\ r_2\leftarrow r_2+r_3}}\begin{pmatrix}1&0&2&1&0\\0&1&-1&0&2\\0&0&0&1&-1\end{pmatrix}\\
&\xrightarrow{r_1\leftarrow r_1-r_3}\begin{pmatrix}1&0&2&0&1\\0&1&-1&0&2\\0&0&0&1&-1\end{pmatrix}=R.
\end{aligned}`}</Eq>
            <p>
              主元列是第 <M>1,2,4</M> 列，所以 <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_4\}`}</M> 是原向量组的一个极大无关组，秩为 <M>3</M>。
              再看自由列第 <M>3</M> 列为 <M>{String.raw`(2,-1,0)^{T}`}</M>，第 <M>5</M> 列为 <M>{String.raw`(1,2,-1)^{T}`}</M>，所以
            </p>
            <Eq>{String.raw`\alpha_3=2\alpha_1-\alpha_2,\qquad
\alpha_5=\alpha_1+2\alpha_2-\alpha_4.`}</Eq>
            <p>
              核对：<M>{String.raw`2\alpha_1-\alpha_2=(2,2,0)^{T}-(1,0,1)^{T}=(1,2,-1)^{T}=\alpha_3`}</M>，
              <M>{String.raw`\alpha_1+2\alpha_2-\alpha_4=(1,1,0)^{T}+(2,0,2)^{T}-(0,1,1)^{T}=(3,0,1)^{T}=\alpha_5`}</M>。
            </p>
            <p>
              极大无关组并不唯一。例如直接验算可知 <M>{String.raw`\{\alpha_1,\alpha_3,\alpha_4\}`}</M> 和{' '}
              <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_5\}`}</M> 也都线性无关且含 3 个向量，因而也都是极大无关组。但每个极大无关组都含 3 个向量。
            </p>
          </>
        }
        keyPoint={
          <>
            极大无关组的<strong>列标号</strong>来自原矩阵；<M>R</M> 的第 3、5 列给出的是表示系数，不是“原组中第 3、5 个向量”。行最简形的主元列它自己只是 <M>{String.raw`e_1,e_2,e_3`}</M>。
          </>
        }
        pitfall={
          <>
            把 <M>R</M> 的主元列直接当作极大无关组，或把系数 <M>{String.raw`(2,-1,0)`}</M> 的三个数当作向量的分量。牢记：<M>R</M> 的列是“坐标”，原向量要从原矩阵中取。
          </>
        }
        method={
          <>
            求极大无关组五步：<strong>按列排 → 只作行变换化行最简形 → 找主元列标号 → 回原组取对应向量 → 自由列读系数并回代核对</strong>。
          </>
        }
      />

      <Figure
        label="图 3.6"
        caption={
          <>
            以例 3.16 的向量组为例：向量按列排成 <M>A</M>，只作初等行变换得到行最简形 <M>R</M>。主元列（第 1、2、4 列）对应原向量组中的{' '}
            <M>{String.raw`\alpha_1,\alpha_2,\alpha_4`}</M>，它们构成一个极大无关组，秩是主元列个数 3；自由列（第 3、5 列）的前三个分量分别给出{' '}
            <M>{String.raw`\alpha_3=2\alpha_1-\alpha_2`}</M> 与 <M>{String.raw`\alpha_5=\alpha_1+2\alpha_2-\alpha_4`}</M>。
            注意行变换改变了列向量本身，却没有改变列之间的线性关系。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 3.6 从向量组到列矩阵、行最简形的主元列与极大无关组（窄屏可左右滑动）">
          <VectorRankFlowFigure />
        </div>
      </Figure>

      <Example
        label="例 3.17"
        title="含参数的向量组：秩与极大无关组的分情况讨论"
        tag="含参数"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`\alpha_1=(1,2,1)^{T},\quad
\alpha_2=(0,1,2)^{T},\quad
\alpha_3=(2,5,\lambda)^{T},\quad
\alpha_4=(1,4,5)^{T}.`}</Eq>
            <p>
              讨论 <M>{String.raw`\lambda`}</M> 取何值时该向量组的秩为 2、为 3，并分别在两种情形下求出一个极大无关组，把其余向量用该极大无关组表示。
            </p>
          </>
        }
        idea={
          <>
            按列排成矩阵，先作去第 1 列的消元；参数 <M>{String.raw`\lambda`}</M> 会集中到第 3 行的一个位置。不要一上来就除以可能为零的 <M>{String.raw`\lambda-4`}</M>，
            必须先判断它是否为 0。注意 <M>{String.raw`\alpha_4=\alpha_1+2\alpha_2`}</M> 对任意 <M>{String.raw`\lambda`}</M> 都成立。
          </>
        }
        solution={
          <>
            <p>按列排矩阵并作行变换：</p>
            <Eq>{String.raw`\begin{pmatrix}1&0&2&1\\2&1&5&4\\1&2&\lambda&5\end{pmatrix}
\xrightarrow{\substack{r_2-2r_1\\ r_3-r_1}}
\begin{pmatrix}1&0&2&1\\0&1&1&2\\0&2&\lambda-2&4\end{pmatrix}
\xrightarrow{r_3-2r_2}
\begin{pmatrix}1&0&2&1\\0&1&1&2\\0&0&\lambda-4&0\end{pmatrix}.`}</Eq>
            <p>
              <strong>（1）<M>{String.raw`\lambda=4`}</M>：</strong>第 3 行成为零行，矩阵的秩为 2，主元列为第 1、2 列。由主元列判别法，
              <M>{String.raw`\{\alpha_1,\alpha_2\}`}</M> 是一个极大无关组。由行最简形
            </p>
            <Eq>{String.raw`R=\begin{pmatrix}1&0&2&1\\0&1&1&2\\0&0&0&0\end{pmatrix}`}</Eq>
            <p>
              读出第 3、4 列：<M>{String.raw`\alpha_3=2\alpha_1+\alpha_2`}</M>，<M>{String.raw`\alpha_4=\alpha_1+2\alpha_2`}</M>。
            </p>
            <p>
              <strong>（2）<M>{String.raw`\lambda\ne4`}</M>：</strong>第 3 行第 3 列的元素 <M>{String.raw`\lambda-4\ne0`}</M>，可以作为第 3 个主元。
              先作 <M>{String.raw`r_3\leftarrow \frac{1}{\lambda-4}r_3`}</M>，再用倍加把第 3 列其余元素消成 0，得
            </p>
            <Eq>{String.raw`R=\begin{pmatrix}1&0&0&1\\0&1&0&2\\0&0&1&0\end{pmatrix}.`}</Eq>
            <p>
              主元列为第 1、2、3 列，故秩为 3，<M>{String.raw`\{\alpha_1,\alpha_2,\alpha_3\}`}</M> 是一个极大无关组；并且{' '}
              <M>{String.raw`\alpha_4=\alpha_1+2\alpha_2`}</M>。
            </p>
            <p>
              <strong>结论：</strong>
              <br />
              <M>{String.raw`\lambda=4`}</M> 时秩为 2，<M>{String.raw`\{\alpha_1,\alpha_2\}`}</M> 是极大无关组，<M>{String.raw`\alpha_3=2\alpha_1+\alpha_2`}</M>，
              <M>{String.raw`\alpha_4=\alpha_1+2\alpha_2`}</M>；<br />
              <M>{String.raw`\lambda\ne4`}</M> 时秩为 3，<M>{String.raw`\{\alpha_1,\alpha_2,\alpha_3\}`}</M> 是极大无关组，<M>{String.raw`\alpha_4=\alpha_1+2\alpha_2`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            当参数留在主元位置 <M>{String.raw`\lambda-4`}</M> 上时，它是否为 0 直接决定还有没有第 3 个主元。分情况后，得到的主元列标号可能不同。
          </>
        }
        pitfall={
          <>
            先把第 3 行除以 <M>{String.raw`\lambda-4`}</M> 再讨论，会漏掉 <M>{String.raw`\lambda=4`}</M>；只写 <M>{String.raw`\lambda=4`}</M> 而忘记说明 <M>{String.raw`\lambda\ne4`}</M> 的情形也不完整。
            另外，<M>{String.raw`\alpha_4`}</M> 与 <M>{String.raw`\lambda`}</M> 无关，表示式中自然不出现 <M>{String.raw`\alpha_4`}</M>。
          </>
        }
        method={
          <>
            含参数秩题：<strong>只作行变换 → 把参数集中到少数位置 → 找出含参数的主元 → 对“主元为 0/不为 0”分类 → 每类写主元列与表示系数</strong>。
          </>
        }
      />

      <Example
        label="例 3.18"
        title="证明两组等价，并由此比较秩"
        tag="证明"
        problem={
          <>
            <p>
              设向量组 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，令
            </p>
            <Eq>{String.raw`\beta_1=\alpha_1+\alpha_2,\qquad
\beta_2=\alpha_2+\alpha_3,\qquad
\beta_3=\alpha_3+\alpha_1.`}</Eq>
            <p>
              证明 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 线性无关，并证明向量组{' '}
              <M>{String.raw`B\colon\beta_1,\beta_2,\beta_3`}</M> 与 <M>{String.raw`A\colon\alpha_1,\alpha_2,\alpha_3`}</M> 等价。
            </p>
          </>
        }
        idea={
          <>
            证 <M>B</M> 线性无关：设 <M>{String.raw`k_1\beta_1+k_2\beta_2+k_3\beta_3=0`}</M>，把它展开成 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 的组合，
            用 <M>A</M> 线性无关得到关于 <M>{String.raw`k_1,k_2,k_3`}</M> 的方程组。
            证等价：既要写 <M>B</M> 由 <M>A</M> 表示（题设已给），也要写 <M>A</M> 由 <M>B</M> 表示（需要解出 <M>{String.raw`\alpha_i`}</M>）。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）<M>B</M> 线性无关。</strong>设 <M>{String.raw`k_1\beta_1+k_2\beta_2+k_3\beta_3=0`}</M>。代入 <M>{String.raw`\beta_i`}</M>：
            </p>
            <Eq>{String.raw`(k_1+k_3)\alpha_1+(k_1+k_2)\alpha_2+(k_2+k_3)\alpha_3=0.`}</Eq>
            <p>
              因为 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，所以
            </p>
            <Eq>{String.raw`\begin{cases}
k_1+k_3=0,\\
k_1+k_2=0,\\
k_2+k_3=0.
\end{cases}`}</Eq>
            <p>
              由前两式得 <M>{String.raw`k_3=-k_1,\ k_2=-k_1`}</M>，代入第三式得 <M>{String.raw`-2k_1=0`}</M>，所以 <M>{String.raw`k_1=k_2=k_3=0`}</M>。
              故 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 线性无关。
            </p>
            <p>
              <strong>（2）两组等价。</strong><M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 由 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 表示是题设；反过来，
            </p>
            <Eq>{String.raw`\alpha_1=\frac12(\beta_1-\beta_2+\beta_3),\qquad
\alpha_2=\frac12(\beta_1+\beta_2-\beta_3),\qquad
\alpha_3=\frac12(-\beta_1+\beta_2+\beta_3).`}</Eq>
            <p>
              例如 <M>{String.raw`\beta_1-\beta_2+\beta_3=(\alpha_1+\alpha_2)-(\alpha_2+\alpha_3)+(\alpha_3+\alpha_1)=2\alpha_1`}</M>，其余两式同理。
              所以 <M>A</M> 可由 <M>B</M> 表示。两组可以互相线性表示，因而等价。由定理 3.3.2（3），它们的秩相等，都是 3。
            </p>
          </>
        }
        keyPoint={
          <>
            证明两组等价必须<strong>双向</strong>：<M>{String.raw`\beta`}</M> 由 <M>{String.raw`\alpha`}</M> 表示和 <M>{String.raw`\alpha`}</M> 由 <M>{String.raw`\beta`}</M> 表示都要写。由此再推出秩相等，使用的是定理 3.3.2，而不是循环论证。
          </>
        }
        pitfall={
          <>
            只写“每个 <M>{String.raw`\beta_i`}</M> 都是 <M>{String.raw`\alpha_j`}</M> 的组合”就宣布等价；或者把“<M>B</M> 是 <M>A</M> 的线性组合”误当成“<M>B</M> 必然与 <M>A</M> 无关”，跳过解系数的步骤。
          </>
        }
        method={
          <>
            抽象向量组的证明：<strong>定义出发设系数 → 展开整理 → 用已知无关性得到系数方程组 → 回代表示证明等价 → 引用秩的性质</strong>。
          </>
        }
      />

      <Example
        label="例 3.19"
        title="含零向量的向量组：秩与全部极大无关组"
        tag="概念"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`\alpha_1=(1,3,-2)^{T},\quad
\alpha_2=(2,6,-4)^{T},\quad
\alpha_3=(0,0,0)^{T},\quad
\alpha_4=(-2,1,0)^{T}.`}</Eq>
            <p>
              （1）求该向量组的秩和全部极大无关组，并说明删去 <M>{String.raw`\alpha_3`}</M> 后秩是否改变；
              <br />
              （2）证明：只含零向量的向量组的秩为 0；含零向量的向量组的任一极大无关组都不含零向量。
            </p>
          </>
        }
        idea={
          <>
            先找明显的关系：<M>{String.raw`\alpha_2=2\alpha_1`}</M>，<M>{String.raw`\alpha_3`}</M> 是零向量。剩下的 <M>{String.raw`\alpha_1,\alpha_4`}</M> 是否无关？
            极大无关组要求“无关”和“再添就相关”两条同时成立。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>显然 <M>{String.raw`\alpha_2=2\alpha_1`}</M>，且 <M>{String.raw`\alpha_3=\theta`}</M> 是零向量。
              <M>{String.raw`\alpha_1=(1,3,-2)^{T}`}</M> 与 <M>{String.raw`\alpha_4=(-2,1,0)^{T}`}</M> 不成比例，所以它们线性无关。
              于是任何含 <M>{String.raw`\alpha_1,\alpha_2`}</M> 的无关部分组至多只能含两者之一，而 <M>{String.raw`\alpha_3`}</M> 又不能加入任何无关组，因此秩为 2。全部极大无关组是
            </p>
            <Eq>{String.raw`\{\alpha_1,\alpha_4\},\qquad \{\alpha_2,\alpha_4\}.`}</Eq>
            <p>
              <M>{String.raw`\alpha_2`}</M> 可由 <M>{String.raw`\alpha_1`}</M> 表示，<M>{String.raw`\alpha_3=\theta`}</M> 可由任何组表示；验证可知这两个二元组都线性无关，且再添入其余向量就相关。
              删去 <M>{String.raw`\alpha_3`}</M> 不改变秩，也不改变极大无关组（秩仍为 2）。
            </p>
            <p>
              <strong>（2）</strong>只含零向量的向量组中，任何非空部分组都含零向量；而含零向量的向量组必线性相关（取零向量系数为 1、其余系数为 0，就得到非零的线性关系）。
              因此它唯一的极大无关组只能是空组，按定义秩为 0。
            </p>
            <p>
              再设 <M>A</M> 含零向量 <M>{String.raw`\theta`}</M>。若 <M>{String.raw`\theta`}</M> 属于 <M>A</M> 的某个极大无关组 <M>S</M>，则 <M>S</M> 含零向量，因而线性相关，与“<M>S</M> 线性无关”矛盾。所以极大无关组不含零向量。
            </p>
          </>
        }
        keyPoint={
          <>
            零向量可以随意添入或删去：它既不能加入任何无关组，也不贡献秩。但<strong>含零向量</strong>并不意味着秩为 0；只有全部向量都是零向量时秩才是 0。
          </>
        }
        pitfall={
          <>
            把“无关”直接当成“极大”：<M>{String.raw`\{\alpha_1\}`}</M> 线性无关，但它不是极大无关组，因为还可以添入 <M>{String.raw`\alpha_4`}</M> 而保持无关。
            另外，求“全部”极大无关组时要检查可能的二元组，不能只写出主元列给出的那一组。
          </>
        }
        method={
          <>
            含零向量的组：<strong>先去掉零向量 → 找其中成比例的向量 → 确定最大无关组的个数 → 列举所有达到该个数的无关子组</strong>。
          </>
        }
      />

      <ExamNote title="极大无关组题：步骤分在哪里">
        <p>
          <strong>规范书写：</strong>① 写“按列排矩阵”；② 明确“只作初等行变换”，写出行最简形；③ 写“主元列为第 <M>{String.raw`j_1,\ldots,j_r`}</M> 列，故{' '}
          <M>{String.raw`\alpha_{j_1},\ldots,\alpha_{j_r}`}</M> 是极大无关组”；④ 写秩为 <M>r</M>；⑤ 对每个自由列写出表示式；⑥ 回代核对。
          缺少“对应原组”这一步，是按列排矩阵题最常见的失分点。
        </p>
        <p>
          <strong>含参数：</strong>先把参数留在主元位置，再按“该主元是否为 0”分类；除法前必须确认除数不为 0。每一类都要重新读主元列，标号可能不同。
        </p>
        <p>
          <strong>检查：</strong>极大无关组含向量个数 = 秩；把表示式代回原向量组至少验证一个等式；不要因为两个向量组秩相等就断言它们等价（反例见定理 3.3.2 的证明）。极大无关组不唯一，但个数唯一。
        </p>
      </ExamNote>

      <h3>二、矩阵的行秩与列秩</h3>

      <p>
        第二章用“最高阶非零子式的阶数”定义了矩阵的秩 <M>{String.raw`r(A)`}</M>。现在矩阵的每一行、每一列本身都是向量，于是同一个矩阵又能从两个方向产生秩：
        行向量组的秩、列向量组的秩。会不会“按行看”和“按列看”得到两个不同的数？
      </p>
      <p>
        猜测很自然：这个数应该和第二章的矩阵秩是同一个，否则“矩阵的秩”这个说法就太脆弱了。下面的定理将证明：
        <strong>对任意矩阵，行秩 = 列秩 = 矩阵的秩</strong>。证明的关键正是上一部分得到的“行变换不改变列间线性关系”。
      </p>

      <h4>1. 行秩与列秩的定义</h4>

      <Definition label="定义 3.3.3" title="矩阵的行秩与列秩">
        <p>
          设 <M>A</M> 是 <M>{String.raw`m\times n`}</M> 矩阵。把 <M>A</M> 的 <M>m</M> 个行向量（作为 <M>{String.raw`\mathbb{R}^{n}`}</M> 中的向量）组成的向量组的秩，称为{' '}
          <M>A</M> 的<strong>行秩</strong>，记作 <M>{String.raw`r_{\text{行}}(A)`}</M>；把 <M>A</M> 的 <M>n</M> 个列向量（作为{' '}
          <M>{String.raw`\mathbb{R}^{m}`}</M> 中的向量）组成的向量组的秩，称为 <M>A</M> 的<strong>列秩</strong>，记作 <M>{String.raw`r_{\text{列}}(A)`}</M>。
        </p>
      </Definition>

      <p>
        行秩、列秩都是上一节定义过的向量组的秩，因此都是非负整数。由定理 3.3.2（4），它们都不超过 <M>{String.raw`\min\{m,n\}`}</M>。
      </p>

      <h4>2. 核心定理：行秩 = 列秩 = 矩阵的秩</h4>

      <Theorem label="定理 3.3.4" title="行秩、列秩与矩阵的秩">
        <p>
          设 <M>A</M> 为 <M>{String.raw`m\times n`}</M> 矩阵。则
        </p>
        <Eq>{String.raw`r_{\text{行}}(A)=r_{\text{列}}(A)=r(A),`}</Eq>
        <p>
          其中 <M>{String.raw`r(A)`}</M> 是第二章用最高阶非零子式定义的矩阵的秩。因此，以后三者统称为 <M>A</M> 的秩。
        </p>
        <p>
          <strong>证明：</strong>只对 <M>A</M> 作初等行变换，把它化为行最简形 <M>R</M>。设 <M>R</M> 有 <M>r</M> 个非零行，也就是有 <M>r</M> 个主元。
        </p>
        <p>
          <strong>第一步：行变换不改变行秩。</strong>由 §2.5，初等行变换相当于左乘可逆矩阵，所以存在可逆矩阵 <M>P</M> 使 <M>R=PA</M>。
          <M>R</M> 的每一行都是 <M>A</M> 的行的线性组合；反过来 <M>{String.raw`A=P^{-1}R`}</M>，<M>A</M> 的每一行也是 <M>R</M> 的行的线性组合。
          因此 <M>A</M> 与 <M>R</M> 的行向量组等价，由定理 3.3.2（3），它们的行秩相等：<M>{String.raw`r_{\text{行}}(A)=r_{\text{行}}(R)`}</M>。
        </p>
        <p>
          <strong>第二步：行变换不改变列向量之间的线性关系，因而保持列秩。</strong>仍记 <M>R=PA</M>，其中 <M>P</M> 可逆。对任意系数 <M>x</M>，
        </p>
        <Eq>{String.raw`Ax=0\iff PAx=0\iff Rx=0.`}</Eq>
        <p>
          所以 <M>A</M> 的列与 <M>R</M> 的列有完全相同的线性关系（这正是引理 3.3.2）。因此 <M>{String.raw`r_{\text{列}}(A)=r_{\text{列}}(R)`}</M>。
        </p>
        <p>
          <strong>第三步：在 <M>R</M> 上数出两个秩。</strong>先看列。由行最简形的定义，<M>R</M> 的主元列是 <M>{String.raw`e_1,\ldots,e_r`}</M>（嵌入到 <M>{String.raw`\mathbb{R}^{m}`}</M> 中），它们线性无关；而 <M>R</M> 的第 <M>r+1</M> 行以下全是 0，
          所以 <M>R</M> 的任意一列都可写成
          <M>{String.raw`(c_1,\ldots,c_r,0,\ldots,0)^{T}=c_1e_1+\cdots+c_re_r`}</M>，是主元列的线性组合。
          故 <M>R</M> 的主元列是列向量组的一个极大无关组，<M>{String.raw`r_{\text{列}}(R)=r`}</M>。
        </p>
        <p>
          再看行。设 <M>R</M> 的非零行为 <M>{String.raw`\rho_1,\ldots,\rho_r`}</M>。若 <M>{String.raw`d_1\rho_1+\cdots+d_r\rho_r=0`}</M>，取第 <M>l</M> 个主元所在的列：在这一列中，只有 <M>{String.raw`\rho_l`}</M> 的分量为 1，其余非零行的对应分量都是 0，
          所以 <M>{String.raw`d_l=0`}</M>。对 <M>{String.raw`l=1,\ldots,r`}</M> 都如此，故 <M>{String.raw`\rho_1,\ldots,\rho_r`}</M> 线性无关；零行不贡献独立的向量，因此 <M>{String.raw`r_{\text{行}}(R)=r`}</M>。
        </p>
        <p>
          <strong>第四步：与第二章的矩阵秩对齐。</strong><M>R</M> 是行阶梯形（行最简形也是行阶梯形），由第二章定理 2.5.3，行阶梯形的非零行数就是矩阵的秩，所以
          <M>{String.raw`r(A)=r(R)=r`}</M>。结合前三步，
        </p>
        <Eq>{String.raw`r_{\text{行}}(A)=r_{\text{行}}(R)=r=r_{\text{列}}(R)=r_{\text{列}}(A)=r(A).`}</Eq>
        <p>
          证毕。这个证明没有把“行秩 = 列秩”当作已知结论来用；它只用第二章关于初等行变换、行阶梯形非零行数与矩阵秩的定理，以及本章 §3.2.3、§3.3.1 的向量组理论。
        </p>
      </Theorem>

      <p>
        现在可以回看第二章。矩阵的秩 <M>{String.raw`r(A)`}</M> 不再只是“最高阶非零子式的阶数”这一个抽象定义：它既有<strong>行向量组的秩</strong>这一读法，也有<strong>列向量组的秩</strong>这一读法。
        行秩和列秩永远相等，所以“行秩 = 列秩 = 矩阵的秩”是一个真正的定理，而不是约定。
      </p>

      <Corollary label="推论 3.3.1" title="转置、排列与初等变换">
        <p>
          设 <M>A</M> 为 <M>{String.raw`m\times n`}</M> 矩阵。则：
        </p>
        <ol className="steps">
          <li>
            <M>{String.raw`r(A)=r(A^{T})`}</M>；
          </li>
          <li>
            若向量组 <M>{String.raw`\alpha_1,\ldots,\alpha_m`}</M> 按列排成矩阵 <M>{String.raw`A=(\alpha_1,\ldots,\alpha_m)`}</M>，则{' '}
            <M>{String.raw`r(\alpha_1,\ldots,\alpha_m)=r(A)`}</M>；按行排成矩阵时，其秩也等于该矩阵的秩；
          </li>
          <li>
            初等行变换不改变矩阵列向量组之间的线性关系，因而保持列秩；初等列变换不改变行向量组之间的线性关系，因而保持行秩。
            求原向量组的极大无关组时，应当按列排、只作行变换。
          </li>
        </ol>
        <p>
          <strong>说明：</strong>（1）<M>{String.raw`A^{T}`}</M> 的列向量组就是 <M>A</M> 的行向量组，由定理 3.3.4，
          <M>{String.raw`r(A^{T})=r_{\text{列}}(A^{T})=r_{\text{行}}(A)=r(A)`}</M>。（2）按列排时矩阵的列向量组就是给定向量组，矩阵的秩等于列秩；按行排时同理。
          （3）是引理 3.3.2 及其转置版本。注意行变换改变列向量本身但保持关系，列变换则保持行向量之间的关系。
        </p>
      </Corollary>

      <h4>3. 行秩、列秩与秩等式的例题</h4>

      <Example
        label="例 3.20"
        title="行秩、列秩与矩阵秩：三者一起验证"
        tag="基础"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&0&1&2\\0&1&1&-1\\1&1&2&1\end{pmatrix}.`}</Eq>
            <p>
              求 <M>A</M> 的行秩、列秩与矩阵的秩，并分别写出 <M>A</M> 的行向量组与列向量组的一个极大无关组，把其余向量用该极大无关组表示。
            </p>
          </>
        }
        idea={
          <>
            行向量有 3 个、列向量有 4 个，但秩不是行数或列数。先观察行与行、列与列之间是否有明显的线性关系；再用定理 3.3.4 把三者统一，
            最后用第二章的子式定义交叉验证。
          </>
        }
        solution={
          <>
            <p>
              记 <M>A</M> 的三行为 <M>{String.raw`\rho_1,\rho_2,\rho_3`}</M>，四列为 <M>{String.raw`\gamma_1,\gamma_2,\gamma_3,\gamma_4`}</M>。直接观察：
            </p>
            <Eq>{String.raw`\rho_3=\rho_1+\rho_2,\qquad
\gamma_3=\gamma_1+\gamma_2,\qquad
\gamma_4=2\gamma_1-\gamma_2.`}</Eq>
            <p>
              <M>{String.raw`\rho_1,\rho_2`}</M> 不成比例，线性无关，而 <M>{String.raw`\rho_3`}</M> 可由它们表示，所以行向量组的秩为 2，一个极大无关组是{' '}
              <M>{String.raw`\{\rho_1,\rho_2\}`}</M>。
            </p>
            <p>
              再看列。<M>{String.raw`\gamma_1=(1,0,1)^{T}`}</M> 与 <M>{String.raw`\gamma_2=(0,1,1)^{T}`}</M> 不成比例，线性无关；<M>{String.raw`\gamma_3,\gamma_4`}</M> 已由它们表示，
              所以列向量组的秩为 2，一个极大无关组是 <M>{String.raw`\{\gamma_1,\gamma_2\}`}</M>，并且
            </p>
            <Eq>{String.raw`\gamma_3=\gamma_1+\gamma_2,\qquad \gamma_4=2\gamma_1-\gamma_2.`}</Eq>
            <p>
              由定理 3.3.4，<M>{String.raw`r(A)=r_{\text{行}}(A)=r_{\text{列}}(A)=2`}</M>。
            </p>
            <p>
              <strong>用第二章的定义核对：</strong>左上角的 2 阶子式{' '}
              <M>{String.raw`\begin{vmatrix}1&0\\0&1\end{vmatrix}=1\ne0`}</M>，所以 <M>{String.raw`r(A)\ge2`}</M>；又 <M>{String.raw`\rho_3=\rho_1+\rho_2`}</M>，任取 3 行时第三行都可由前两行表示，
              故所有 3 阶子式都为 0，<M>{String.raw`r(A)\le2`}</M>。因此 <M>{String.raw`r(A)=2`}</M>，与上面的向量组视角一致。
            </p>
          </>
        }
        keyPoint={
          <>
            “2”来自“最多 2 个线性无关的行（或列）”，不是“有 3 行”或“有 4 列”。行秩和列秩从两个方向数，结果由定理 3.3.4 保证相同。
          </>
        }
        pitfall={
          <>
            把行秩理解成“非零行的个数”而不先化为行阶梯形；或者看到 <M>A</M> 是三行就误以为秩为 3。列秩也不是列数 4。
          </>
        }
        method={
          <>
            矩阵求秩：<strong>先找明显的行/列线性关系 → 数独立行或独立列 → 用定理统一为 r(A) → 需要时用非零子式或行阶梯形验证</strong>。
          </>
        }
      />

      <Example
        label="例 3.21"
        title="含参数矩阵：行秩、列秩与分类讨论"
        tag="含参数"
        problem={
          <>
            <p>
              设
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&1&1&1\\1&2&3&4\\1&0&-1&-2\\1&a&5&7\end{pmatrix}.`}</Eq>
            <p>
              （1）讨论 <M>a</M> 取何值时 <M>{String.raw`r(A)=2`}</M>，何时 <M>{String.raw`r(A)=3`}</M>；
              <br />
              （2）在两种情形下，分别求 <M>A</M> 的行向量组与列向量组的一个极大无关组，并把其余的列用该极大无关组表示。
            </p>
          </>
        }
        idea={
          <>
            先看行：第 3 行为什么特殊？它恰好是 <M>{String.raw`2\rho_1-\rho_2`}</M>，因此行秩至多为 3。参数只在第 4 行，作行变换后它会集中成含 <M>a</M> 的因子；
            对这个因子是否为 0 分类即可。主元列与表示系数仍从行最简形读出。
          </>
        }
        solution={
          <>
            <p>
              记 <M>A</M> 的行向量为 <M>{String.raw`\rho_1,\rho_2,\rho_3,\rho_4`}</M>，列向量为 <M>{String.raw`\gamma_1,\ldots,\gamma_4`}</M>。先作初等行变换：
            </p>
            <Eq>{String.raw`\begin{aligned}
A&\xrightarrow{\substack{r_2-r_1\\ r_3-r_1\\ r_4-r_1}}
\begin{pmatrix}1&1&1&1\\0&1&2&3\\0&-1&-2&-3\\0&a-1&4&6\end{pmatrix}\\
&\xrightarrow{\substack{r_3+r_2\\ r_4-(a-1)r_2}}
\begin{pmatrix}1&1&1&1\\0&1&2&3\\0&0&0&0\\0&0&6-2a&9-3a\end{pmatrix}
\xrightarrow{r_3\leftrightarrow r_4}
\begin{pmatrix}1&1&1&1\\0&1&2&3\\0&0&(3-a)2&(3-a)3\\0&0&0&0\end{pmatrix}.
\end{aligned}`}</Eq>
            <p>
              由 <M>{String.raw`\rho_3=2\rho_1-\rho_2`}</M>，其实行秩从一开始就不超过 3。
            </p>
            <p>
              <strong>情形一：<M>a=3</M>。</strong>此时第 3 行成为零行，且最后一行也为零行，<M>{String.raw`r(A)=2`}</M>。继续化为行最简形：
            </p>
            <Eq>{String.raw`R=\begin{pmatrix}1&0&-1&-2\\0&1&2&3\\0&0&0&0\\0&0&0&0\end{pmatrix}.`}</Eq>
            <p>
              主元列为第 1、2 列，故 <M>{String.raw`\{\gamma_1,\gamma_2\}`}</M> 是列向量组的一个极大无关组。由 <M>R</M> 的第 3、4 列读出
            </p>
            <Eq>{String.raw`\gamma_3=-\gamma_1+2\gamma_2,\qquad
\gamma_4=-2\gamma_1+3\gamma_2.`}</Eq>
            <p>
              行向量组方面，<M>{String.raw`\rho_3=2\rho_1-\rho_2`}</M>，且当 <M>a=3</M> 时{' '}
              <M>{String.raw`\rho_4=(1,3,5,7)^{T}=-\rho_1+2\rho_2`}</M>，所以一个极大无关组是 <M>{String.raw`\{\rho_1,\rho_2\}`}</M>，行秩为 2。
            </p>
            <p>
              <strong>情形二：<M>{String.raw`a\ne3`}</M>。</strong>第三行第 3 列的元素 <M>{String.raw`2(3-a)\ne0`}</M>，可以作第 3 个主元。先除以 <M>{String.raw`2(3-a)`}</M>，再把第 3 列的其余元素消成 0，得
            </p>
            <Eq>{String.raw`R=\begin{pmatrix}1&0&0&-\frac12\\0&1&0&0\\0&0&1&\frac32\\0&0&0&0\end{pmatrix}.`}</Eq>
            <p>
              主元列为第 1、2、3 列，所以 <M>{String.raw`\{\gamma_1,\gamma_2,\gamma_3\}`}</M> 是列向量组的一个极大无关组，且
            </p>
            <Eq>{String.raw`\gamma_4=-\frac12\gamma_1+\frac32\gamma_3.`}</Eq>
            <p>
              此时行向量组中 <M>{String.raw`\rho_1,\rho_2,\rho_4`}</M> 线性无关（否则秩会小于 3），而 <M>{String.raw`\rho_3=2\rho_1-\rho_2`}</M>，故 <M>{String.raw`\{\rho_1,\rho_2,\rho_4\}`}</M> 是行向量组的一个极大无关组。
            </p>
            <p>
              <strong>结论：</strong>
              <br />
              <M>a=3</M> 时 <M>{String.raw`r(A)=2`}</M>，列极大无关组可取 <M>{String.raw`\{\gamma_1,\gamma_2\}`}</M>，行极大无关组可取 <M>{String.raw`\{\rho_1,\rho_2\}`}</M>；
              <br />
              <M>{String.raw`a\ne3`}</M> 时 <M>{String.raw`r(A)=3`}</M>，列极大无关组可取 <M>{String.raw`\{\gamma_1,\gamma_2,\gamma_3\}`}</M>，行极大无关组可取 <M>{String.raw`\{\rho_1,\rho_2,\rho_4\}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            含参数矩阵的秩：把参数集中到某个主元位置，再讨论它是否为 0。每一类都重新确定主元列；列极大无关组与表示系数可直接读出。
            行秩和列秩在每类中都相等，这是定理 3.3.4 的检验。
          </>
        }
        pitfall={
          <>
            还没讨论 <M>{String.raw`a=3`}</M> 就先除以 <M>{String.raw`3-a`}</M>；或者只算了列秩就默认行秩是同一个数而不说明依据（要引用定理 3.3.4）。
            此外，<M>a=3</M> 时 <M>{String.raw`\rho_4=-\rho_1+2\rho_2`}</M>，不要把 <M>{String.raw`\rho_1,\rho_2,\rho_4`}</M> 错当成极大无关组。
          </>
        }
        method={
          <>
            参数矩阵：<strong>先找固定行关系 → 行变换把参数集中 → 对含参数主元分类 → 每类取主元列与行极大无关组 → 对照行秩=列秩检查</strong>。
          </>
        }
      />

      <ExamNote title="行秩=列秩：证明题与参数题的得分点">
        <p>
          <strong>证明题：</strong>“行变换不改变列向量间的线性关系”要写出理由：行变换相当于左乘可逆矩阵 <M>P</M>，<M>{String.raw`Ax=0\iff PAx=0`}</M>。
          再把矩阵化成行最简形 <M>R</M>：用主元列证明列秩，用非零行证明行秩，最后用第二章“阶梯形非零行数 = 矩阵的秩”接上 <M>{String.raw`r(A)`}</M>。
          不要用待证的结论反推待证的结论，也不要把“化为阶梯形”写成“用列变换”。
        </p>
        <p>
          <strong>参数题：</strong>目标是让参数只出现在少数几个位置（最好是一个主元），然后对“该主元是否为零”分类。分类后主元列可能改变，表示系数也会不同。
          检查时至少验证：极大无关组所含向量个数 = 秩；其余向量确能由它表示；行秩与列秩相同。
        </p>
        <p>
          <strong>与第二章对齐：</strong>“矩阵的秩”既可用于最高阶非零子式，也可用于行向量组或列向量组的秩；但“矩阵的秩 = 1”不等于“只有一行或一列”，“秩”与“行数、列数、维数”不是一回事。
        </p>
      </ExamNote>

      <Example
        label="例 3.22"
        title="证明秩等式：r(Aᵀ)=r(A) 与 r(AᵀA)=r(A)"
        tag="证明"
        problem={
          <>
            <p>
              设 <M>A</M> 为 <M>{String.raw`m\times n`}</M> 实矩阵。证明：
              （1）<M>{String.raw`r(A^{T})=r(A)`}</M>；
              （2）<M>{String.raw`r(A^{T}A)=r(A)`}</M>。
            </p>
          </>
        }
        idea={
          <>
            （1）转置把行和列互换，直接用“行秩 = 列秩”。（2）两个方向互相夹：
            一方面，<M>{String.raw`A^{T}A`}</M> 的列是 <M>{String.raw`A^{T}`}</M> 的列的线性组合，所以列秩不超过 <M>A</M> 的行秩；
            另一方面，从 <M>A</M> 的列极大无关组出发，用实向量的长度平方证明对应的 <M>{String.raw`A^{T}A`}</M> 的列线性无关。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong><M>{String.raw`A^{T}`}</M> 的列向量组就是 <M>A</M> 的行向量组，所以由定理 3.3.4，
            </p>
            <Eq>{String.raw`r(A^{T})=r_{\text{列}}(A^{T})=r_{\text{行}}(A)=r(A).`}</Eq>
            <p>
              <strong>（2）</strong>记 <M>{String.raw`r=r(A)`}</M>，并把 <M>A</M> 的列向量记为 <M>{String.raw`\gamma_1,\ldots,\gamma_n`}</M>。
            </p>
            <p>
              <strong>上界：</strong><M>{String.raw`A^{T}A`}</M> 的第 <M>j</M> 列是 <M>{String.raw`A^{T}\gamma_j`}</M>，它是 <M>{String.raw`A^{T}`}</M> 的列（即 <M>A</M> 的行）的线性组合。
              所以 <M>{String.raw`A^{T}A`}</M> 的列向量组可由 <M>{String.raw`A^{T}`}</M> 的列向量组线性表示。由定理 3.3.2（1）和定理 3.3.4，
            </p>
            <Eq>{String.raw`r(A^{T}A)\le r(A^{T})=r(A).`}</Eq>
            <p>
              <strong>下界：</strong>取 <M>A</M> 的列向量组的一个极大无关组{' '}
              <M>{String.raw`\gamma_{i_1},\ldots,\gamma_{i_r}`}</M>。考虑 <M>{String.raw`A^{T}A`}</M> 中对应的 <M>r</M> 列：
              <M>{String.raw`A^{T}\gamma_{i_1},\ldots,A^{T}\gamma_{i_r}`}</M>。设
            </p>
            <Eq>{String.raw`c_1A^{T}\gamma_{i_1}+\cdots+c_rA^{T}\gamma_{i_r}=0.`}</Eq>
            <p>
              令 <M>{String.raw`y=c_1\gamma_{i_1}+\cdots+c_r\gamma_{i_r}`}</M>，则 <M>{String.raw`A^{T}y=0`}</M>。
              因为 <M>y</M> 是 <M>A</M> 的列的线性组合，可写成 <M>y=Ax</M>（<M>{String.raw`x\in\mathbb{R}^{n}`}</M>）。于是 <M>{String.raw`A^{T}Ax=0`}</M>，左乘 <M>{String.raw`x^{T}`}</M> 得
            </p>
            <Eq>{String.raw`0=x^{T}A^{T}Ax=(Ax)^{T}(Ax)=\|y\|^{2}.`}</Eq>
            <p>
              实向量的长度平方为 0，故 <M>y=0</M>。由 <M>{String.raw`\gamma_{i_1},\ldots,\gamma_{i_r}`}</M> 线性无关，得 <M>{String.raw`c_1=\cdots=c_r=0`}</M>。
              所以这 <M>r</M> 个列向量线性无关，<M>{String.raw`r(A^{T}A)\ge r`}</M>。结合上界，<M>{String.raw`r(A^{T}A)=r=r(A)`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            证明两个秩相等，优先用“互相夹逼”。上界用“新向量组可由旧向量组表示 ⇒ 秩不超过”；下界用“找出 r 个线性无关的列”。
            在整条证明中，<M>A</M> 是实矩阵这一点用在了 <M>{String.raw`(Ax)^{T}(Ax)=\|Ax\|^{2}`}</M> 上。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`A^{T}A`}</M> 和 <M>{String.raw`AA^{T}`}</M> 混为一谈；或者一上来就假定 <M>{String.raw`A^{T}A`}</M> 可逆（实际它可能不可逆，本题只证明秩相等）。
            还有，从 <M>{String.raw`A^{T}y=0`}</M> 不能直接推出 <M>y=0</M>；必须利用题目中 <M>y</M> 来自 <M>A</M> 的列空间，再取 <M>x</M> 用长度平方。
          </>
        }
        method={
          <>
            秩等式的证明：<strong>先看转置/行秩与列秩 → 用“表示”得一个方向的不等式 → 选极大无关组构造另一方向 → 两边夹出相等</strong>。
          </>
        }
      />

      <Example
        label="例 3.23"
        title="用行秩与列秩重新解释 r(AB) ≤ min{r(A), r(B)}"
        tag="证明"
        problem={
          <>
            <p>
              设 <M>A</M> 为 <M>{String.raw`m\times n`}</M> 矩阵，<M>B</M> 为 <M>{String.raw`n\times p`}</M> 矩阵。
              证明 <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>，并指出每一步用的是行秩还是列秩。
            </p>
          </>
        }
        idea={
          <>
            <M>AB</M> 的每一列是 <M>A</M> 的列的线性组合（系数来自 <M>B</M> 的列）；<M>AB</M> 的每一行是 <M>B</M> 的行的线性组合（系数来自 <M>A</M> 的行）。
            列方向给出不超过 <M>r(A)</M>，行方向给出不超过 <M>r(B)</M>，两者结合即可。
          </>
        }
        solution={
          <>
            <p>
              <strong>列方向：</strong>设 <M>B</M> 的列向量为 <M>{String.raw`b_1,\ldots,b_p`}</M>。则 <M>AB</M> 的第 <M>j</M> 列是{' '}
              <M>{String.raw`(AB)_j=Ab_j`}</M>，而 <M>{String.raw`Ab_j`}</M> 是 <M>A</M> 的列向量以 <M>{String.raw`b_j`}</M> 的分量为系数的线性组合。
              因此 <M>AB</M> 的列向量组可由 <M>A</M> 的列向量组线性表示。于是
            </p>
            <Eq>{String.raw`r_{\text{列}}(AB)\le r_{\text{列}}(A)=r(A).`}</Eq>
            <p>
              而由定理 3.3.4，<M>{String.raw`r(AB)=r_{\text{列}}(AB)`}</M>，所以 <M>{String.raw`r(AB)\le r(A)`}</M>。
            </p>
            <p>
              <strong>行方向：</strong>设 <M>A</M> 的行向量为 <M>{String.raw`\rho_1^{T},\ldots,\rho_m^{T}`}</M>。则 <M>AB</M> 的第 <M>i</M> 行是{' '}
              <M>{String.raw`\rho_i^{T}B`}</M>，而 <M>{String.raw`\rho_i^{T}B`}</M> 是 <M>B</M> 的行向量以 <M>{String.raw`\rho_i`}</M> 的分量为系数的线性组合。
              因此 <M>AB</M> 的行向量组可由 <M>B</M> 的行向量组线性表示。于是
            </p>
            <Eq>{String.raw`r_{\text{行}}(AB)\le r_{\text{行}}(B)=r(B).`}</Eq>
            <p>
              同样由定理 3.3.4，<M>{String.raw`r(AB)=r_{\text{行}}(AB)`}</M>，所以 <M>{String.raw`r(AB)\le r(B)`}</M>。两式合并，得{' '}
              <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>。
            </p>
            <p>
              这也解释了第二章用子式和初等变换证明过的同一条不等式：乘法不会创造新的列方向（受 <M>A</M> 限制），也不会创造新的行方向（受 <M>B</M> 限制）。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>AB</M> 的<strong>列</strong>受 <M>A</M> 的列限制，给出 <M>{String.raw`r(AB)\le r(A)`}</M>；<M>AB</M> 的<strong>行</strong>受 <M>B</M> 的行限制，给出{' '}
            <M>{String.raw`r(AB)\le r(B)`}</M>。两边都用到了“行秩 = 列秩 = 矩阵的秩”。
          </>
        }
        pitfall={
          <>
            只从列方向得到 <M>{String.raw`r(AB)\le r(A)`}</M> 就结束；或误以为 <M>{String.raw`r(AB)=r(A)`}</M> / <M>{String.raw`r(B)`}</M> 恒成立。乘法秩不等式只有上界，等号需要额外条件。
          </>
        }
        method={
          <>
            乘积的秩不等式：<strong>看列 → 用 A 的列秩得一个上界；看行 → 用 B 的行秩得另一个上界；取较小者</strong>。
          </>
        }
      />

      <p>
        下面把上面的判断过程交给你亲手操作：实验 3.4 用行变换观察“列向量会变、列关系与秩不变”，实验 3.5 让你自己选候选组，用主元列检验它是否极大。
      </p>

      <VectorRankLab />
      <MaxIndependentLab />

      <Pitfall title="五个最容易混淆的点">
        <ul>
          <li>
            <strong>极大无关组不唯一：</strong>“极大”是不能再添，不是“唯一”。不同极大无关组所含向量个数相同，这就是秩。
          </li>
          <li>
            <strong>主元列要回到原组：</strong>行最简形的主元列是标准单位向量，只能提供<strong>列标号</strong>；极大无关组是原向量组中对应标号的向量，表示系数从自由列读出。
          </li>
          <li>
            <strong>秩 ≠ 维数 ≠ 向量个数：</strong>向量组的秩是“最多留下几个向量”，不超过向量个数，也不超过所在空间维数；矩阵的秩不超过 <M>{String.raw`\min\{m,n\}`}</M>。
          </li>
          <li>
            <strong>秩 ≠ 非零行数（除非已化阶梯形）：</strong>矩阵的秩等于<strong>行阶梯形</strong>的非零行数；原矩阵的非零行数或非零元素个数都不一定等于秩。
          </li>
          <li>
            <strong>等价 ⇒ 秩相等，但秩相等 ⇏ 等价：</strong>例如 <M>{String.raw`\mathbb{R}^{2}`}</M> 中的 <M>{String.raw`\{(1,0)^{T}\}`}</M> 与{' '}
            <M>{String.raw`\{(0,1)^{T}\}`}</M> 秩都为 1，却不等价。含零向量 \(\ne\) 秩为 0；只有零向量组的秩才是 0。
          </li>
        </ul>
      </Pitfall>

      <Connection label="接下来会看到">
        <p>
          §3.4 会定义由向量组生成的子空间 <M>{String.raw`L(\alpha_1,\ldots,\alpha_m)`}</M>：极大无关组就是它的一组基，向量组的秩就是它的维数；
          而矩阵的行空间、列空间的维数，都等于本章证明的 <M>{String.raw`r(A)`}</M>。主元列给出列空间的一组基，主元行给出行空间的一组基。
        </p>
        <p>
          第四章讨论线性方程组时，系数矩阵的行最简形会直接告诉我们哪些变量是主元变量、哪些是自由变量，自由变量的个数正是 <M>{String.raw`n-r(A)`}</M>；
          这和本节用主元列描述“独立信息”是同一件事。第五章的特征子空间维数也会用到秩：<M>{String.raw`A-\lambda E`}</M> 的秩越小，对应特征子空间越大。
        </p>
      </Connection>

      <KeyTakeaway
        title="§3.3 带走这五点"
        points={[
          <>
            极大无关组 = 线性无关且能表示原组中每个向量；向量组的秩 = 极大无关组所含向量个数。有限向量组必有极大无关组，极大无关组不唯一，但个数相同。
          </>,
          <>
            等价向量组秩相等，反之不成立；若 <M>B</M> 可由 <M>A</M> 表示，则 <M>{String.raw`r(B)\le r(A)`}</M>。含零向量不改变秩，只有零向量组的秩为 0。
          </>,
          <>
            求法：按列排成矩阵 → <strong>只作初等行变换</strong>化行最简形 → 主元列标号对应原向量组中的极大无关组 → 自由列前 <M>r</M> 个分量给出表示系数。
            行变换会改变列向量本身，但不会改变列之间的线性关系。
          </>,
          <>
            对任意矩阵 <M>A</M>，行秩 = 列秩 = <M>{String.raw`r(A)`}</M>（第二章定义的矩阵秩）；<M>{String.raw`r(A^{T})=r(A)`}</M>。
            证明的关键是：行变换不改变列关系、行最简形的主元列无关且其余列可由它们表示。
          </>,
          <>
            含参数时，把参数集中到主元位置再分类；矩阵的秩与行数、列数、维数、非零行数（未化阶梯形前）都不一定相等。
          </>,
        ]}
      />

      <Quiz
        eyebrow="随堂检验 · §3.3"
        title="极大无关组与秩：六道题检查“主元列与行/列秩”"
        intro="答案与解析在提交后出现。第 1 题查相关性与极大无关组，第 2 题求秩，第 3 题查行秩/列秩的多选，第 4 题判断行变换对列关系的影响，第 5 题含参数，第 6 题填写表示系数；第 2、5、6 题分别用到 numeric 与 matrix。"
        questions={questions}
      />
    </>
  );
}
