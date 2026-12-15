import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MethodMapFigure } from '@/components/figures/ch3-s5-method-map';
import { Quiz } from '@/components/quiz/Quiz';
import type { Question } from '@/components/quiz/types';
import {
  BigQuestion,
  Connection,
  ExamNote,
  Example,
  Figure,
  KeyTakeaway,
} from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';

/* ------------------------------------------------------------------ */
/*  随堂检验 · §3.5                                                    */
/* ------------------------------------------------------------------ */

const questions: Question[] = [
  {
    id: 'ch3-s5-q1',
    type: 'single',
    layer: 'L3',
    tag: '含参数相关',
    prompt: (
      <>
        设{' '}
        <M>{String.raw`\boldsymbol{\alpha}_1=(1,1,2)^{T},\ \boldsymbol{\alpha}_2=(2,3,5)^{T},\ \boldsymbol{\alpha}_3=(1,a,3)^{T}`}</M>
        。若 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3`}</M> 线性相关，则{' '}
        <M>a=</M>（　）。
      </>
    ),
    options: [
      <><M>-2</M></>,
      <><M>1</M></>,
      <><M>2</M></>,
      <><M>3</M></>,
    ],
    correct: 2,
    explanation: (
      <>
        <p>三个向量都是 3 维，以它们为列作行列式：</p>
        <Eq>{String.raw`\begin{vmatrix}1&2&1\\1&3&a\\2&5&3\end{vmatrix}=2-a.`}</Eq>
        <p>
          线性相关 <M>{String.raw`\iff`}</M> 行列式为 0，故 <M>a=2</M>。此时{' '}
          <M>{String.raw`\boldsymbol{\alpha}_3=(1,2,3)^{T}=\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_1`}</M>，确实相关。
        </p>
      </>
    ),
    pitfall: (
      <>
        行列式只适用于“个数 = 维数”的向量组；本题恰好是 3 个 3 维向量。另外，<M>a=2</M> 时秩为 2，不要因为“相关”就误判为秩 1：<M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 不成比例。
      </>
    ),
  },
  {
    id: 'ch3-s5-q2',
    type: 'numeric',
    layer: 'L3',
    tag: '向量组的秩',
    prompt: (
      <>
        设{' '}
        <M>{String.raw`\boldsymbol{\alpha}_1=(1,2,1,0)^{T},\ \boldsymbol{\alpha}_2=(0,1,1,2)^{T},\ \boldsymbol{\alpha}_3=(1,1,0,1)^{T},\ \boldsymbol{\alpha}_4=(1,3,2,2)^{T}`}</M>
        ，则向量组的秩 <M>{String.raw`r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)=`}</M>
        （　）。
      </>
    ),
    answer: 3,
    placeholder: '填数值',
    explanation: (
      <>
        <p>
          注意 <M>{String.raw`\boldsymbol{\alpha}_4=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M>，所以秩不超过 3。
          再检查 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3`}</M>：取第 1、2、4 个坐标组成 3 阶子式，
        </p>
        <Eq>{String.raw`\begin{vmatrix}1&0&1\\2&1&1\\0&2&1\end{vmatrix}=3\ne0,`}</Eq>
        <p>
          所以 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3`}</M> 线性无关，秩至少为 3。因此{' '}
          <M>r=3</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        找到 <M>{String.raw`\boldsymbol{\alpha}_4=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M> 只能说明秩 <M>{String.raw`\le 3`}</M>，不能直接填 2；还必须验证至少有三个向量线性无关。行变换或非零 3 阶子式都可以完成这一步。
      </>
    ),
  },
  {
    id: 'ch3-s5-q3',
    type: 'multiple',
    layer: 'L4',
    tag: '概念辨析',
    prompt: (
      <>
        下列关于向量组与秩的说法中，正确的有（　）。
      </>
    ),
    options: [
      <>若向量组 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_s`}</M> 线性无关，则它的任意部分组也线性无关。</>,
      <>若向量组 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_s`}</M> 线性相关，则其中每一个向量都可由其余向量线性表示。</>,
      <>若两个向量组的秩相等，则这两个向量组等价。</>,
      <>向量组的极大无关组可能不唯一，但所含向量个数相同。</>,
      <>若向量组 <M>{String.raw`\mathrm{I}`}</M> 可由向量组 <M>{String.raw`\mathrm{II}`}</M> 线性表示，则 <M>{String.raw`r(\mathrm{I})\le r(\mathrm{II})`}</M>。</>,
    ],
    correct: [0, 3, 4],
    explanation: (
      <>
        <p>
          A 正确：整体无关 ⇒ 任意部分组无关（逆否：部分相关 ⇒ 整体相关）。D 正确：极大无关组不唯一，但所含向量个数都等于秩。
          E 正确：这是“可由另一组线性表示”的秩的基本性质。
        </p>
        <p>
          B 错：线性相关只保证<strong>至少有一个</strong>向量可由其余向量表示。例如{' '}
          <M>{String.raw`\boldsymbol{\alpha}_1=(0,0),\ \boldsymbol{\alpha}_2=(1,0)`}</M> 线性相关，但{' '}
          <M>{String.raw`\boldsymbol{\alpha}_2`}</M> 不能由零向量表示。
        </p>
        <p>
          C 错：秩相等只是等价的必要条件，不是充分条件。例如{' '}
          <M>{String.raw`\{(1,0)\}`}</M> 与 <M>{String.raw`\{(0,1)\}`}</M> 的秩都为 1，但互不能表示。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“线性相关”理解成“每一个向量都有冗余”；把“秩相等”当成“等价”。等价要求两个方向都能线性表示，而不仅仅是秩相同。
      </>
    ),
  },
  {
    id: 'ch3-s5-q4',
    type: 'matrix',
    layer: 'L4',
    tag: '基与坐标',
    prompt: (
      <>
        在 <M>{String.raw`\mathbb{R}^{3}`}</M> 中，设基{' '}
        <M>{String.raw`\boldsymbol{b}_1=(1,1,1)^{T},\ \boldsymbol{b}_2=(1,1,0)^{T},\ \boldsymbol{b}_3=(1,0,1)^{T}`}</M>
        ，求 <M>{String.raw`\boldsymbol{v}=(2,3,1)^{T}`}</M> 在基{' '}
        <M>{String.raw`\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3`}</M> 下的坐标向量（按{' '}
        <M>{String.raw`\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3`}</M> 的顺序，写成列向量）。
      </>
    ),
    rows: 3,
    cols: 1,
    answer: [[2], [1], [-1]],
    prefix: <M>{String.raw`\boldsymbol{c}=`}</M>,
    explanation: (
      <>
        <p>
          设 <M>{String.raw`\boldsymbol{v}=x_1\boldsymbol{b}_1+x_2\boldsymbol{b}_2+x_3\boldsymbol{b}_3`}</M>，按分量得
        </p>
        <Eq>{String.raw`\begin{cases}x_1+x_2+x_3=2,\\ x_1+x_2=3,\\ x_1+x_3=1.\end{cases}`}</Eq>
        <p>
          由第二式 <M>{String.raw`x_1+x_2=3`}</M> 代入第一式得 <M>{String.raw`x_3=-1`}</M>；再由第三式得 <M>{String.raw`x_1=2`}</M>；最后 <M>{String.raw`x_2=1`}</M>。
          所以坐标向量为 <M>{String.raw`(2,1,-1)^{T}`}</M>。
        </p>
        <p>
          回验：<M>{String.raw`2\boldsymbol{b}_1+\boldsymbol{b}_2-\boldsymbol{b}_3=2(1,1,1)+(1,1,0)-(1,0,1)=(2,3,1)=\boldsymbol{v}`}</M>。
        </p>
      </>
    ),
    pitfall: (
      <>
        坐标不是向量在标准基下的分量 <M>{String.raw`(2,3,1)`}</M>；坐标依赖于所选基。解出后要按{' '}
        <M>{String.raw`x_1\boldsymbol{b}_1+x_2\boldsymbol{b}_2+x_3\boldsymbol{b}_3=\boldsymbol{v}`}</M> 回验，并注意坐标顺序与基向量顺序一致。
      </>
    ),
  },
  {
    id: 'ch3-s5-q5',
    type: 'single',
    layer: 'L5',
    tag: '秩的不等式',
    prompt: (
      <>
        设 <M>A</M> 为 <M>{String.raw`3\times4`}</M> 矩阵，<M>B</M> 为 <M>{String.raw`4\times3`}</M> 矩阵，则下列结论中一定成立的是（　）。
      </>
    ),
    options: [
      <><M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M></>,
      <><M>{String.raw`r(AB)=r(A)\,r(B)`}</M></>,
      <>若 <M>{String.raw`r(A)=3`}</M>，则 <M>{String.raw`r(AB)=r(B)`}</M>。</>,
      <>若 <M>{String.raw`r(B)=3`}</M>，则 <M>{String.raw`r(AB)=r(A)`}</M>。</>,
    ],
    correct: 0,
    explanation: (
      <>
        <p>
          A 是秩的基本不等式，对任意可乘矩阵都成立。B 显然错误：秩并不按乘积相乘。
        </p>
        <p>
          C 的反例：取{' '}
          <M>{String.raw`A=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&1&0\end{pmatrix}`}</M>
          （<M>{String.raw`r(A)=3`}</M>），
          <M>{String.raw`B=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\\1&1&1\end{pmatrix}`}</M>
          （<M>{String.raw`r(B)=1`}</M>），则 <M>{String.raw`AB=O`}</M>，<M>{String.raw`r(AB)=0\ne r(B)`}</M>。
        </p>
        <p>
          D 的反例：取{' '}
          <M>{String.raw`B=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\\0&0&0\end{pmatrix}`}</M>
          （<M>{String.raw`r(B)=3`}</M>），
          <M>{String.raw`A=\begin{pmatrix}0&0&0&1\\0&0&0&0\\0&0&0&0\end{pmatrix}`}</M>
          （<M>{String.raw`r(A)=1`}</M>），则仍有 <M>{String.raw`AB=O`}</M>，<M>{String.raw`r(AB)=0\ne r(A)`}</M>。
        </p>
        <p>
          根源：<M>{String.raw`r(AB)=r(B)`}</M> 需要 <M>A</M> 的<strong>列</strong>向量组线性无关（本题需{' '}
          <M>{String.raw`r(A)=4`}</M>，但 <M>{String.raw`3\times4`}</M> 矩阵不可能）；<M>{String.raw`r(AB)=r(A)`}</M> 需要{' '}
          <M>B</M> 的<strong>行</strong>向量组线性无关（本题需 <M>{String.raw`r(B)=4`}</M>，但 <M>{String.raw`4\times3`}</M> 矩阵不可能）。
          <M>{String.raw`r(A)=3`}</M> 只说明 <M>A</M> 行满秩，<M>{String.raw`r(B)=3`}</M> 只说明 <M>B</M> 列满秩。
        </p>
      </>
    ),
    pitfall: (
      <>
        把“行满秩”与“列满秩”混为一谈，或以为“满秩”就一定能保持乘积的秩。记清两个等号条件的方向：<M>A</M> 列满秩保 <M>B</M> 的秩，<M>B</M> 行满秩保 <M>A</M> 的秩。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Section 5                                                          */
/* ------------------------------------------------------------------ */

export function Section5() {
  return (
    <>
      <BigQuestion>
        学完第三章，面对一道向量题，你第一眼应该看到什么：是“有没有冗余”，是“最多留几个”，还是“换一组坐标”？为什么同样几组向量，有人三步就化到行最简形，有人一开始就把矩阵排错了？
      </BigQuestion>

      <p className="lead">
        这一节不引入新概念。我们把第三章压缩成一条主线、一张方法表和一份公式清单，再用七道综合例题，把“识别信号—选择入口—写完整步骤”练成习惯。
        时间有限的话，优先抓住“相关/无关 → 秩与极大无关组 → 基/维数/坐标”这条主线；正交化是这条主线上的重要工具。
      </p>

      <h3>一、内容概要</h3>

      <h4>1. 知识网络：一条主线，四个问题</h4>
      <p>
        第三章从 <M>{String.raw`n`}</M> 维向量出发，先定义线性组合与线性表示，再问一组向量有没有冗余（线性相关/无关）；
        留下最多的一组互不冗余的向量，就是极大无关组，它的个数就是秩。把向量按列排成矩阵后，矩阵的秩、行秩、列秩与向量组的秩完全统一。
        最后，用极大无关组撑起一个子空间，得到基、维数与坐标。
      </p>
      <ul>
        <li>
          <strong>关系（§3.2）：</strong>一个向量能否由其余向量表示？一组向量里有没有多余的？等价就是两组向量能互相表示。
        </li>
        <li>
          <strong>数量（§3.3）：</strong>最多能留下多少个互不冗余的向量？答案是秩，它等于以向量为列的矩阵的秩。
        </li>
        <li>
          <strong>坐标（§3.4）：</strong>选定一组“最省”的向量撑起子空间，就得到基；维数由基固定，坐标在固定基下唯一。
        </li>
        <li>
          <strong>工具（§3.2.4）：</strong>正交向量组与 Gram–Schmidt 正交化让长度、夹角和坐标的计算变简单。
        </li>
      </ul>
      <p>
        <strong>箭头链：</strong>
        <M>{String.raw`n`}</M> 维向量 → 线性运算 → 线性组合/线性表示 → 线性相关/无关 → 极大无关组/秩 → 行秩 = 列秩 = 矩阵秩 → 基/维数/坐标；
        正交化贯穿在“表示”和“坐标”的工具箱里。
      </p>

      <h4>2. 方法表：看到什么，先做什么</h4>
      <div className="table-scroll">
        <table className="editorial-table">
          <thead>
            <tr>
              <th>题目信号</th>
              <th>第一步</th>
              <th>关键工具</th>
              <th>本节例题</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>含参数，判断向量组是否相关</td>
              <td>向量按列排成矩阵；算行列式化行阶梯形，含参数先因式分解</td>
              <td>
                <M>{String.raw`n`}</M> 个 <M>{String.raw`n`}</M> 维向量可用行列式；一般情形比较 <M>{String.raw`r(A)`}</M> 与向量个数
              </td>
              <td>例 3.30</td>
            </tr>
            <tr>
              <td>问“能否线性表示”或“两组是否等价”</td>
              <td>表示：解 <M>{String.raw`Ax=\boldsymbol{\beta}`}</M>；等价：两个方向都写出来</td>
              <td>线性方程组的表示系数、向量组等价的定义</td>
              <td>例 3.31</td>
            </tr>
            <tr>
              <td>求秩、极大无关组、其余向量的表示</td>
              <td>向量按列排成矩阵，化行最简形</td>
              <td>主元列、秩 = 主元个数、非主元列系数从行最简形读出</td>
              <td>例 3.32</td>
            </tr>
            <tr>
              <td>行秩、列秩、矩阵秩、<M>{String.raw`r(A^{T})`}</M></td>
              <td>初等行变换化阶梯形；另找主元列</td>
              <td>
                <M>{String.raw`r(A)=`}</M> 行秩 <M>{String.raw`=`}</M> 列秩 <M>{String.raw`=r(A^{T})`}</M>
              </td>
              <td>例 3.33</td>
            </tr>
            <tr>
              <td>求子空间的基、维数与坐标</td>
              <td>先找生成组的极大无关组做基；再解坐标方程</td>
              <td>基 = 无关 + 生成；维数唯一；固定基下坐标唯一</td>
              <td>例 3.34</td>
            </tr>
            <tr>
              <td>正交化、单位化、正交基下坐标</td>
              <td>对已正交化的向量逐次减投影，再单位化</td>
              <td>Gram–Schmidt 公式；正交基坐标公式</td>
              <td>例 3.35</td>
            </tr>
            <tr>
              <td>证明秩的不等式或秩相等</td>
              <td>把矩阵的行、列分别看作向量组</td>
              <td>行秩 = 列秩 = 矩阵秩；线性表示与秩</td>
              <td>例 3.36</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Figure
        label="图 3.8"
        caption={
          <>
            第三章综合题的方法决策图。先区分六类问法，再选择对应工具；顶部是所有题目的共同准备，底部是证明题入口与交卷检查。
            窄屏可左右滑动查看完整图。
          </>
        }
      >
        <div className="figure-scroll" tabIndex={0} role="group" aria-label="图 3.8 第三章方法决策图（窄屏可左右滑动）">
          <MethodMapFigure />
        </div>
      </Figure>

      <h4>3. 必背公式与适用条件</h4>
      <div className="table-scroll">
        <table className="editorial-table">
          <thead>
            <tr>
              <th>公式 / 结论</th>
              <th>条件与说明</th>
              <th>常见用途</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <M>{String.raw`k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol{0}`}</M>
              </td>
              <td>
                线性相关：存在不全为零的 <M>{String.raw`k_i`}</M>；线性无关：只有全为零的系数。向量必须同维。
              </td>
              <td>用定义判断相关/无关、写非零线性关系</td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`r(A)<m\iff`}</M> 相关；<M>{String.raw`r(A)=m\iff`}</M> 无关
              </td>
              <td>
                <M>A</M> 以 <M>{String.raw`m`}</M> 个向量为列；<M>{String.raw`m>n`}</M> 时必相关；<M>{String.raw`m=n`}</M> 时可用行列式。
              </td>
              <td>判定相关/无关、求参数</td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`\mathrm{I}`}</M> 与 <M>{String.raw`\mathrm{II}`}</M> 等价
              </td>
              <td>等价 ⇔ 两组能互相线性表示；等价 ⇒ 秩相等，反之不成立。</td>
              <td>等价证明、用已知组的秩判断另一组</td>
            </tr>
            <tr>
              <td>主元列 ⇔ 一个极大无关组；秩 = 主元个数</td>
              <td>把向量按列排成矩阵，化行最简形；主元列要回到原向量组。</td>
              <td>求秩、极大无关组、其余向量的表示</td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`r(A)=`}</M> 行秩 <M>{String.raw`=`}</M> 列秩 <M>{String.raw`=r(A^{T})`}</M>
              </td>
              <td>对任意 <M>{String.raw`m\times n`}</M> 矩阵；向量组的秩 = 以向量为列的矩阵的秩。</td>
              <td>行列秩互化、矩阵秩综合</td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>
              </td>
              <td>
                <M>AB</M> 可乘；等号需要额外条件，例如 <M>A</M> 列满秩时 <M>{String.raw`r(AB)=r(B)`}</M>。
              </td>
              <td>秩的证明与选择题</td>
            </tr>
            <tr>
              <td>
                基：线性无关 + 生成；<M>{String.raw`\dim L(\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m)=r(\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m)`}</M>
              </td>
              <td>有限维子空间；基不唯一，个数（维数）唯一；维数不超过所在空间维数。</td>
              <td>求子空间的基与维数、扩充/替换基</td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`\boldsymbol{\gamma}=x_1\boldsymbol{b}_1+\cdots+x_r\boldsymbol{b}_r`}</M>
              </td>
              <td>
                基 <M>{String.raw`\boldsymbol{b}_1,\ldots,\boldsymbol{b}_r`}</M> 固定后，坐标 <M>{String.raw`(x_1,\ldots,x_r)`}</M> 唯一；基不同，坐标不同。
              </td>
              <td>求坐标、判断向量是否在子空间中</td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`\boldsymbol{\alpha}\cdot\boldsymbol{\beta}=0`}</M>；非零正交组必线性无关
              </td>
              <td>两两正交且均非零；零向量与任意向量正交，但不作为正交组中的好向量。</td>
              <td>正交判定、证明无关</td>
            </tr>
            <tr>
              <td>
                <M>{String.raw`\boldsymbol{u}_1=\boldsymbol{\alpha}_1,\quad \boldsymbol{u}_k=\boldsymbol{\alpha}_k-\sum_{i<k}\dfrac{\boldsymbol{\alpha}_k\cdot\boldsymbol{u}_i}{\boldsymbol{u}_i\cdot\boldsymbol{u}_i}\boldsymbol{u}_i`}</M>
              </td>
              <td>
                Gram–Schmidt；若原组线性无关，所有 <M>{String.raw`\boldsymbol{u}_i\ne\boldsymbol{0}`}</M>，再令{' '}
                <M>{String.raw`\boldsymbol{e}_i=\boldsymbol{u}_i/\|\boldsymbol{u}_i\|`}</M>。
              </td>
              <td>正交化、单位化、求标准正交基</td>
            </tr>
            <tr>
              <td>
                正交基下 <M>{String.raw`c_i=\dfrac{\boldsymbol{\beta}\cdot\boldsymbol{u}_i}{\boldsymbol{u}_i\cdot\boldsymbol{u}_i}`}</M>；标准正交基下 <M>{String.raw`c_i=\boldsymbol{\beta}\cdot\boldsymbol{e}_i`}</M>
              </td>
              <td>基必须先正交（标准正交）；坐标公式来自投影。</td>
              <td>正交基下的坐标</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>4. 高频失分点</h4>
      <ul>
        <li>
          <strong>线性相关 ≠ 每一个向量都能被其余表示：</strong>定义只要求<strong>至少有一个</strong>；含零向量的向量组必相关。
        </li>
        <li>
          <strong>行列式的适用范围：</strong>只有 <M>{String.raw`n`}</M> 个 <M>{String.raw`n`}</M> 维向量才能用行列式判相关；<M>{String.raw`n+1`}</M> 个 <M>{String.raw`n`}</M> 维向量必相关，但不能“算行列式”。
        </li>
        <li>
          <strong>按列排矩阵：</strong>以向量为列；初等行变换不改变列之间的线性关系，但会改变列向量本身；主元列要回到原向量组的列标号。
        </li>
        <li>
          <strong>极大无关组不唯一，秩唯一：</strong>不要只认“前几个”；非主元列用主元列表示时，系数从行最简形的对应列读出，符号别写反。
        </li>
        <li>
          <strong>等价与等秩：</strong>等价 ⇒ 秩相等；秩相等 ⇏ 等价。等价必须两个方向都能线性表示。
        </li>
        <li>
          <strong>基的两件事：</strong>线性无关 + 生成子空间，缺一不可；维数由基中向量个数决定，基不唯一但维数唯一。
        </li>
        <li>
          <strong>坐标依赖基：</strong>坐标不是向量本身的分量；固定基下坐标唯一，换基必须重新解方程。
        </li>
        <li>
          <strong>正交与无关：</strong>非零正交组必线性无关；线性无关组不一定正交；零向量不能放入正交组。
        </li>
        <li>
          <strong>Gram–Schmidt 的投影：</strong>每一步要减去在<strong>已正交化</strong>的所有向量上的投影，不是只在原始向量上投影；正交化后不要忘记单位化。若正交化中出现零向量，说明原向量组相关。
        </li>
        <li>
          <strong>秩的不等式与满秩：</strong><M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M> 不能写成等号；<M>A</M> 列满秩才有 <M>{String.raw`r(AB)=r(B)`}</M>，<M>B</M> 行满秩才有 <M>{String.raw`r(AB)=r(A)`}</M>。
        </li>
        <li>
          <strong>含参数先分类：</strong>除以含参数的式子前先说明它不为零；每个零点代回检查秩；最后写“综上”。
        </li>
      </ul>

      <h3>二、典型例题分析</h3>

      <p>
        下面七道题按“含参数相关性 → 线性表示/等价 → 秩与极大无关组 → 行秩/列秩 → 基/维数/坐标 → 正交化 → 综合证明”排列。
        每道题都先给识别信号，再给完整步骤；建议先遮住解答，每题限时 5–8 分钟。
      </p>

      <Example
        label="例 3.30"
        title="含参数的线性相关性：先把每个临界值找全"
        tag="考试风格"
        problem={
          <>
            <p>设向量组</p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1=\begin{pmatrix}a\\1\\2\end{pmatrix},\quad \boldsymbol{\alpha}_2=\begin{pmatrix}1\\a\\1\end{pmatrix},\quad \boldsymbol{\alpha}_3=\begin{pmatrix}2\\2\\a\end{pmatrix}.`}</Eq>
            <p>
              （1）讨论 <M>a</M> 取何值时，<M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3`}</M>{' '}
              线性相关；何时线性无关。
            </p>
            <p>（2）当它们线性相关时，分别写出一个非零线性关系，并求该向量组的秩。</p>
          </>
        }
        idea={
          <>
            三个三维向量是否相关，看行列式是否为零。含参数时，把行列式因式分解，再对每个零点代回检查秩和关系；不要只找到一个零点就结束。
          </>
        }
        solution={
          <>
            <p>
              以 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3`}</M> 为列作矩阵 <M>A</M>，有
            </p>
            <Eq>{String.raw`|A|=\begin{vmatrix}a&1&2\\1&a&2\\2&1&a\end{vmatrix}=a(a^2-2)-(a-4)+2(1-2a)=a^3-7a+6=(a-1)(a-2)(a+3).`}</Eq>
            <p>
              所以当 <M>{String.raw`a\ne1,2,-3`}</M> 时，<M>{String.raw`|A|\ne0`}</M>，三个向量线性无关，秩为 3。
              下面逐一检查三个零点：
            </p>
            <p>
              <strong>当 <M>a=1</M> 时：</strong>
              <M>{String.raw`\boldsymbol{\alpha}_1=(1,1,2)^{T},\ \boldsymbol{\alpha}_2=(1,1,1)^{T},\ \boldsymbol{\alpha}_3=(2,2,1)^{T}`}</M>。
              直接验证
            </p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1-3\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3=\boldsymbol{0}.`}</Eq>
            <p>
              系数不全为零，故线性相关；又 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 不成比例，秩至少为 2，而由{' '}
              <M>{String.raw`|A|=0`}</M> 知秩小于 3，所以秩为 2。
            </p>
            <p>
              <strong>当 <M>a=2</M> 时：</strong>
              <M>{String.raw`\boldsymbol{\alpha}_1=(2,1,2)^{T},\ \boldsymbol{\alpha}_2=(1,2,1)^{T},\ \boldsymbol{\alpha}_3=(2,2,2)^{T}`}</M>。验证
            </p>
            <Eq>{String.raw`2\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-3\boldsymbol{\alpha}_3=\boldsymbol{0}.`}</Eq>
            <p>
              同理，<M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 不成比例，所以秩为 2。
            </p>
            <p>
              <strong>当 <M>a=-3</M> 时：</strong>
              <M>{String.raw`\boldsymbol{\alpha}_1=(-3,1,2)^{T},\ \boldsymbol{\alpha}_2=(1,-3,1)^{T},\ \boldsymbol{\alpha}_3=(2,2,-3)^{T}`}</M>。验证
            </p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3=\boldsymbol{0}.`}</Eq>
            <p>
              <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 仍不成比例，所以秩为 2。
            </p>
            <p>
              <strong>结论：</strong>当 <M>{String.raw`a\in\{1,2,-3\}`}</M> 时线性相关，秩为 2；
              当 <M>{String.raw`a\notin\{1,2,-3\}`}</M> 时线性无关，秩为 3。
            </p>
          </>
        }
        keyPoint={
          <>
            三个三维向量判相关，行列式最快；含参数一定要“因式分解 → 每个零点代回”。行列式为零只说明秩小于 3，还要确认秩是 2 还是 1。
          </>
        }
        pitfall={
          <>
            只令一个因子为零就收工；或把 <M>a=1</M> 时的相关误判为秩 1（三个向量并不全成比例）。行列式展开的符号也要逐项核对，别把 <M>{String.raw`a^3-7a+6`}</M> 的常数项写错。
          </>
        }
        method={
          <>
            含参数相关性：<strong>按列作矩阵 → 行列式 → 因式分解 → 各零点代回 → 求秩与关系</strong>；若向量个数不等于维数，改用行变换。
          </>
        }
      />

      <Example
        label="例 3.31"
        title="线性表示与向量组等价：两个方向都要写全"
        tag="提高"
        problem={
          <>
            <p>设</p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1=\begin{pmatrix}2\\1\\0\end{pmatrix},\quad \boldsymbol{\alpha}_2=\begin{pmatrix}1\\0\\2\end{pmatrix},\quad \boldsymbol{\alpha}_3=\begin{pmatrix}0\\2\\1\end{pmatrix},`}</Eq>
            <p>并令</p>
            <Eq>{String.raw`\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\quad \boldsymbol{\beta}_2=\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\quad \boldsymbol{\beta}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3.`}</Eq>
            <p>
              （1）求 <M>{String.raw`\boldsymbol{\gamma}=(4,7,7)^{T}`}</M> 由{' '}
              <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3`}</M> 线性表示的系数；
            </p>
            <p>（2）证明向量组 <M>{String.raw`A=\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\}`}</M> 与 <M>{String.raw`B=\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3\}`}</M> 等价；</p>
            <p>（3）判断 <M>B</M> 是否线性无关。</p>
          </>
        }
        idea={
          <>
            表示问题就是解线性方程组；等价必须验证两个方向：每个 <M>{String.raw`\boldsymbol{\beta}_j`}</M> 能由 <M>A</M> 表示，每个{' '}
            <M>{String.raw`\boldsymbol{\alpha}_i`}</M> 也能由 <M>B</M> 表示。最后由等价保持秩，判断 <M>B</M> 是否无关。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>先算
            </p>
            <Eq>{String.raw`|A|=\begin{vmatrix}2&1&0\\1&0&2\\0&2&1\end{vmatrix}=-9\ne0,`}</Eq>
            <p>
              所以 <M>A</M> 的三个列向量线性无关，表示唯一。设{' '}
              <M>{String.raw`\boldsymbol{\gamma}=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+x_3\boldsymbol{\alpha}_3`}</M>，则
            </p>
            <Eq>{String.raw`\left(\begin{array}{ccc|c}2&1&0&4\\1&0&2&7\\0&2&1&7\end{array}\right)\xrightarrow{\text{行变换}}\left(\begin{array}{ccc|c}1&0&0&1\\0&1&0&2\\0&0&1&3\end{array}\right).`}</Eq>
            <p>
              因此 <M>{String.raw`(\boldsymbol{\gamma})=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+x_3\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2+3\boldsymbol{\alpha}_3`}</M>，
              表示系数为 <M>{String.raw`(1,2,3)`}</M>。
            </p>
            <p>
              <strong>（2）</strong>先算出 <M>{String.raw`\boldsymbol{\beta}_1=(3,1,2)^{T},\ \boldsymbol{\beta}_2=(1,2,3)^{T},\ \boldsymbol{\beta}_3=(3,3,3)^{T}`}</M>。
              由定义，每个 <M>{String.raw`\boldsymbol{\beta}_j`}</M> 都是 <M>{String.raw`\boldsymbol{\alpha}_i`}</M> 的线性组合，所以 <M>B</M> 可由 <M>A</M> 线性表示。
              反过来，直接验证
            </p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1=\boldsymbol{\beta}_3-\boldsymbol{\beta}_2,\quad \boldsymbol{\alpha}_2=\boldsymbol{\beta}_1+\boldsymbol{\beta}_2-\boldsymbol{\beta}_3,\quad \boldsymbol{\alpha}_3=\boldsymbol{\beta}_3-\boldsymbol{\beta}_1.`}</Eq>
            <p>
              所以 <M>A</M> 也可由 <M>B</M> 线性表示。两个方向都成立，故 <M>A</M> 与 <M>B</M> 等价。
            </p>
            <p>
              <strong>（3）</strong>等价向量组的秩相等。由（1）中 <M>{String.raw`|A|=-9\ne0`}</M> 知 <M>r(A)=3</M>，所以 <M>r(B)=3</M>。
              <M>B</M> 只有 3 个向量，因此 <M>B</M> 线性无关。
            </p>
          </>
        }
        keyPoint={
          <>
            等价的定义是<strong>互相线性表示</strong>；只证明一个方向不够。等价 ⇒ 秩相等，所以可用 <M>A</M> 的秩判断 <M>B</M>；但“秩相等 ⇒ 等价”不成立。
          </>
        }
        pitfall={
          <>
            只把 <M>B</M> 用 <M>A</M> 表示出来就宣布等价，漏掉反方向；或把 <M>{String.raw`\boldsymbol{\alpha}_2`}</M> 的表达式符号写错。也别忘了：等价不是“两个向量组相等”。
          </>
        }
        method={
          <>
            表示题：<strong>解 <M>{String.raw`Ax=\boldsymbol{\gamma}`}</M></strong>，有解即能表示；系数对应写法。等价题：<strong>分别说明两组可由另一组表示</strong>；判断无关时用行列式或秩，不要靠猜。
          </>
        }
      />

      <Example
        label="例 3.32"
        title="求秩与极大无关组：主元列要回到原向量组"
        tag="考试风格"
        problem={
          <>
            <p>设</p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1=\begin{pmatrix}1\\1\\0\\0\end{pmatrix},\quad \boldsymbol{\alpha}_2=\begin{pmatrix}0\\1\\1\\0\end{pmatrix},\quad \boldsymbol{\alpha}_3=\begin{pmatrix}1\\2\\1\\0\end{pmatrix},\quad \boldsymbol{\alpha}_4=\begin{pmatrix}0\\0\\1\\1\end{pmatrix},\quad \boldsymbol{\alpha}_5=\begin{pmatrix}1\\0\\0\\1\end{pmatrix}.`}</Eq>
            <p>求该向量组的秩和一个极大无关组，并将其余向量用这个极大无关组线性表示。</p>
          </>
        }
        idea={
          <>
            把五个向量按列排成 <M>{String.raw`4\times5`}</M> 矩阵，化行最简形。主元列对应的原向量组成一个极大无关组，非主元列的表示系数直接从行最简形读出。
          </>
        }
        solution={
          <>
            <p>按列排矩阵并作初等行变换：</p>
            <Eq>{String.raw`A=\begin{pmatrix}1&0&1&0&1\\1&1&2&0&0\\0&1&1&1&0\\0&0&0&1&1\end{pmatrix}.`}</Eq>
            <p>
              依次作 <M>{String.raw`r_2-r_1`}</M>、<M>{String.raw`r_3-r_2`}</M>、<M>{String.raw`r_4-r_3`}</M>（每一步都用上一行化简后的结果），得行最简形
            </p>
            <Eq>{String.raw`R=\begin{pmatrix}1&0&1&0&1\\0&1&1&0&-1\\0&0&0&1&1\\0&0&0&0&0\end{pmatrix}.`}</Eq>
            <p>
              非零行有 3 行，主元列是第 1、2、4 列，所以秩为 3，且{' '}
              <M>{String.raw`\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4\}`}</M> 是一个极大无关组。
            </p>
            <p>
              看非主元列：第 3 列对应 <M>{String.raw`(1,1,0)^{T}`}</M>，第 5 列对应 <M>{String.raw`(1,-1,1)^{T}`}</M>，所以
            </p>
            <Eq>{String.raw`\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\qquad \boldsymbol{\alpha}_5=\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_4.`}</Eq>
            <p>
              回验：<M>{String.raw`\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2=(1,2,1,0)^{T}=\boldsymbol{\alpha}_3`}</M>，{' '}
              <M>{String.raw`\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_4=(1,0,0,1)^{T}=\boldsymbol{\alpha}_5`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            秩 = 行最简形的非零行数 = 主元列数；极大无关组取主元列对应的<strong>原向量</strong>；其余向量的系数写在行最简形对应列中。
          </>
        }
        pitfall={
          <>
            看到 <M>{String.raw`\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M> 就选前三个，忽略了第 4 列；或者把化简后矩阵的第 1、2、4 列当成新的向量。第 5 列的系数是 <M>{String.raw`(1,-1,1)`}</M>，别把负号丢了。
          </>
        }
        method={
          <>
            求极大无关组五步：<strong>按列排矩阵 → 化行最简形 → 记主元列 → 数秩并选极大无关组 → 用主元列表示其余列</strong>。
          </>
        }
      />

      <Example
        label="例 3.33"
        title="行秩与列秩：一个含参数矩阵的两种数法"
        tag="综合"
        problem={
          <>
            <p>设</p>
            <Eq>{String.raw`A=\begin{pmatrix}1&2&-1&3\\2&4&-2&6\\0&1&1&2\\1&3&0&a\end{pmatrix}.`}</Eq>
            <p>（1）讨论 <M>r(A)</M> 随 <M>a</M> 的变化；</p>
            <p>（2）分别就 <M>a=5</M> 与 <M>{String.raw`a\ne5`}</M> 两种情形，指出行向量组与列向量组的一个极大无关组；</p>
            <p>（3）验证 <M>{String.raw`r(A)=r(A^{T})`}</M>。</p>
          </>
        }
        idea={
          <>
            先作初等行变换看非零行数，得到 <M>A</M> 的秩。行秩由原矩阵的行向量看，列秩由主元列看；最后用“行秩 = 列秩 = 矩阵秩”统一。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>对 <M>A</M> 作初等行变换：
            </p>
            <Eq>{String.raw`A\xrightarrow{r_2-2r_1}\begin{pmatrix}1&2&-1&3\\0&0&0&0\\0&1&1&2\\1&3&0&a\end{pmatrix}\xrightarrow{r_2\leftrightarrow r_3}\begin{pmatrix}1&2&-1&3\\0&1&1&2\\0&0&0&0\\1&3&0&a\end{pmatrix}.`}</Eq>
            <p>
              再作 <M>{String.raw`r_4-r_1`}</M>，然后 <M>{String.raw`r_4-r_2`}</M>（<M>{String.raw`r_2`}</M> 为化简后的第二行）：
            </p>
            <Eq>{String.raw`\xrightarrow{r_4-r_1}\begin{pmatrix}1&2&-1&3\\0&1&1&2\\0&0&0&0\\0&1&1&a-3\end{pmatrix}\xrightarrow{r_4-r_2}\begin{pmatrix}1&2&-1&3\\0&1&1&2\\0&0&0&a-5\\0&0&0&0\end{pmatrix}.`}</Eq>
            <p>
              因此：当 <M>a=5</M> 时，<M>{String.raw`r(A)=2`}</M>；当 <M>{String.raw`a\ne5`}</M> 时，<M>{String.raw`r(A)=3`}</M>。
            </p>
            <p>
              <strong>（2）行向量组：</strong>原矩阵中 <M>{String.raw`r_2=2r_1`}</M> 恒成立，且{' '}
              <M>{String.raw`r_4-r_1-r_3=(0,0,0,a-5)`}</M>。所以：
            </p>
            <ul>
              <li>
                当 <M>a=5</M> 时，<M>{String.raw`r_4=r_1+r_3`}</M>，且 <M>{String.raw`r_1,r_3`}</M> 不成比例，行向量组的一个极大无关组是{' '}
                <M>{String.raw`\{r_1,r_3\}`}</M>；
              </li>
              <li>
                当 <M>{String.raw`a\ne5`}</M> 时，<M>{String.raw`r_4-r_1-r_3\ne\boldsymbol{0}`}</M>，所以{' '}
                <M>{String.raw`r_1,r_3,r_4`}</M> 线性无关，行向量组的一个极大无关组是 <M>{String.raw`\{r_1,r_3,r_4\}`}</M>。
              </li>
            </ul>
            <p>
              <strong>列向量组：</strong>继续化为行最简形。当 <M>a=5</M> 时
            </p>
            <Eq>{String.raw`\begin{pmatrix}1&2&-1&3\\0&1&1&2\\0&0&0&0\\0&0&0&0\end{pmatrix}\to\begin{pmatrix}1&0&-3&-1\\0&1&1&2\\0&0&0&0\\0&0&0&0\end{pmatrix},`}</Eq>
            <p>
              主元列为第 1、2 列，故 <M>{String.raw`\{\boldsymbol{c}_1,\boldsymbol{c}_2\}`}</M> 是一个极大无关组，且{' '}
              <M>{String.raw`\boldsymbol{c}_3=-3\boldsymbol{c}_1+\boldsymbol{c}_2`}</M>，<M>{String.raw`\boldsymbol{c}_4=-\boldsymbol{c}_1+2\boldsymbol{c}_2`}</M>。
            </p>
            <p>当 <M>{String.raw`a\ne5`}</M> 时</p>
            <Eq>{String.raw`\begin{pmatrix}1&2&-1&3\\0&1&1&2\\0&0&0&1\\0&0&0&0\end{pmatrix}\to\begin{pmatrix}1&0&-3&0\\0&1&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix},`}</Eq>
            <p>
              主元列为第 1、2、4 列，故 <M>{String.raw`\{\boldsymbol{c}_1,\boldsymbol{c}_2,\boldsymbol{c}_4\}`}</M> 是一个极大无关组，且{' '}
              <M>{String.raw`\boldsymbol{c}_3=-3\boldsymbol{c}_1+\boldsymbol{c}_2`}</M>。
            </p>
            <p>
              <strong>（3）</strong>由（2）知，<M>a=5</M> 时行秩 = 列秩 = 2，<M>{String.raw`a\ne5`}</M> 时行秩 = 列秩 = 3。
              而 <M>{String.raw`A^{T}`}</M> 的秩就是 <M>A</M> 的列秩，故两种情形下都有{' '}
              <M>{String.raw`r(A)=r(A^{T})`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            矩阵的秩 = 行秩 = 列秩；<M>{String.raw`r(A^{T})=r(A)`}</M>。含参数矩阵的秩，行变换比行列式更通用；行、列极大无关组要分别回到原行和原列。
          </>
        }
        pitfall={
          <>
            本题中 <M>{String.raw`|A|=0`}</M> 恒成立（因为 <M>{String.raw`r_2=2r_1`}</M>），不能由此断定秩为 2；<M>{String.raw`a\ne5`}</M> 时秩其实是 3。
            另外，行变换后的列向量已经变了，但列之间的线性关系不变，所以主元列必须对应原矩阵 <M>A</M> 的列标号。
          </>
        }
        method={
          <>
            含参数矩阵秩：<strong>化行阶梯形 → 看非零行数</strong>；求行/列极大无关组：<strong>分别从原行、原列读主元</strong>；最后用行秩 = 列秩 = 矩阵秩汇合。
          </>
        }
      />

      <Example
        label="例 3.34"
        title="基、维数与坐标：同一个向量，两组坐标"
        tag="综合"
        problem={
          <>
            <p>设 <M>{String.raw`W=L(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)\subseteq\mathbb{R}^{4}`}</M>，其中</p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1=\begin{pmatrix}1\\1\\0\\1\end{pmatrix},\quad \boldsymbol{\alpha}_2=\begin{pmatrix}0\\1\\1\\0\end{pmatrix},\quad \boldsymbol{\alpha}_3=\begin{pmatrix}1\\2\\1\\1\end{pmatrix},\quad \boldsymbol{\alpha}_4=\begin{pmatrix}0\\0\\1\\1\end{pmatrix}.`}</Eq>
            <p>（1）求 <M>{String.raw`\dim W`}</M> 和 <M>W</M> 的一组基；</p>
            <p>
              （2）设
              <M>{String.raw`\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M>，
              <M>{String.raw`\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_4`}</M>，
              <M>{String.raw`\boldsymbol{\beta}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_4`}</M>，证明{' '}
              <M>{String.raw`\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3\}`}</M> 也是 <M>W</M> 的一组基；
            </p>
            <p>
              （3）求 <M>{String.raw`\boldsymbol{\gamma}=2\boldsymbol{\alpha}_1+3\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_4`}</M> 在基{' '}
              <M>{String.raw`\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4\}`}</M> 与基{' '}
              <M>{String.raw`\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3\}`}</M> 下的坐标。
            </p>
          </>
        }
        idea={
          <>
            先利用 <M>{String.raw`\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M> 删掉多余生成元，再验证剩下三个向量无关。第二组基用“在旧基下的坐标矩阵可逆”来判断；坐标通过解线性方程组得到。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>因为 <M>{String.raw`\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2`}</M>，所以{' '}
              <M>{String.raw`W=L(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4)`}</M>。设
            </p>
            <Eq>{String.raw`x\boldsymbol{\alpha}_1+y\boldsymbol{\alpha}_2+z\boldsymbol{\alpha}_4=\boldsymbol{0},`}</Eq>
            <p>
              即 <M>{String.raw`(x,\ x+y,\ y+z,\ x+z)^{T}=(0,0,0,0)^{T}`}</M>。由第一分量得 <M>x=0</M>，再由第二分量得 <M>y=0</M>，最后由第三分量得 <M>z=0</M>。
              所以 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4`}</M> 线性无关，且它们生成 <M>W</M>，从而是 <M>W</M> 的一组基，
              <M>{String.raw`\dim W=3`}</M>。
            </p>
            <p>
              <strong>（2）</strong>在基 <M>{String.raw`\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4\}`}</M> 下，三个新向量的坐标列分别为
            </p>
            <Eq>{String.raw`\begin{pmatrix}1\\1\\0\end{pmatrix},\quad \begin{pmatrix}0\\1\\1\end{pmatrix},\quad \begin{pmatrix}1\\1\\1\end{pmatrix},\qquad P=\begin{pmatrix}1&0&1\\1&1&1\\0&1&1\end{pmatrix}.`}</Eq>
            <p>
              计算 <M>{String.raw`|P|=1\ne0`}</M>，所以 <M>P</M> 可逆。这说明三个新向量在 <M>W</M> 中线性无关（若它们有非零线性关系，乘以 <M>{String.raw`P^{-1}`}</M> 就会得到旧基的非零关系），
              又 <M>{String.raw`\dim W=3`}</M>，所以 <M>{String.raw`\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3\}`}</M> 也是 <M>W</M> 的一组基。
            </p>
            <p>
              <strong>（3）</strong>先算
            </p>
            <Eq>{String.raw`\boldsymbol{\gamma}=2\boldsymbol{\alpha}_1+3\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_4=\begin{pmatrix}2\\5\\5\\4\end{pmatrix}.`}</Eq>
            <p>
              在基 <M>{String.raw`\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4\}`}</M> 下，由定义直接读出坐标为{' '}
              <M>{String.raw`(2,3,2)^{T}`}</M>。
            </p>
            <p>
              设 <M>{String.raw`\boldsymbol{\gamma}=x_1\boldsymbol{\beta}_1+x_2\boldsymbol{\beta}_2+x_3\boldsymbol{\beta}_3`}</M>。换成旧基的坐标，即解
              <M>{String.raw`P(x_1,x_2,x_3)^{T}=(2,3,2)^{T}`}</M>：
            </p>
            <Eq>{String.raw`\begin{cases}x_1+x_3=2,\\ x_1+x_2+x_3=3,\\ x_2+x_3=2.\end{cases}`}</Eq>
            <p>
              第二式减第一式得 <M>{String.raw`x_2=1`}</M>；第二式减第三式得 <M>{String.raw`x_1=1`}</M>；再得 <M>{String.raw`x_3=1`}</M>。
              所以在基 <M>{String.raw`\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3\}`}</M> 下的坐标为 <M>{String.raw`(1,1,1)^{T}`}</M>。
            </p>
            <p>
              回验：<M>{String.raw`\boldsymbol{\beta}_1+\boldsymbol{\beta}_2+\boldsymbol{\beta}_3=\boldsymbol{\gamma}`}</M>，因为{' '}
              <M>{String.raw`(1,2,1,1)^{T}+(0,1,2,1)^{T}+(1,2,2,2)^{T}=(2,5,5,4)^{T}`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            一个向量在固定基下的坐标唯一，但换一组基，坐标会变。第二组基的验证可以转化为“坐标矩阵是否可逆”；求坐标就是解线性方程组，最后代回原向量检验。
          </>
        }
        pitfall={
          <>
            把 <M>{String.raw`(2,3,2)`}</M> 直接当成两组基下的同一坐标；或只验证 <M>{String.raw`\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3`}</M> 线性无关，却忘了说明它们都在 <M>W</M> 中、且 <M>{String.raw`\dim W=3`}</M>。基的判定必须同时“无关”与“生成”。
          </>
        }
        method={
          <>
            子空间基与坐标：<strong>找生成组的极大无关组做基，说明维数；换基时把新基在旧基下的坐标排成矩阵，解 <M>{String.raw`Px_{\text{新}}=x_{\text{旧}}`}</M></strong>。
          </>
        }
      />

      <Example
        label="例 3.35"
        title="Gram–Schmidt 正交化与正交基下的坐标"
        tag="考试风格"
        problem={
          <>
            <p>在 <M>{String.raw`\mathbb{R}^{3}`}</M> 中，设</p>
            <Eq>{String.raw`\boldsymbol{\alpha}_1=\begin{pmatrix}3\\4\\0\end{pmatrix},\quad \boldsymbol{\alpha}_2=\begin{pmatrix}7\\1\\0\end{pmatrix},\quad \boldsymbol{\alpha}_3=\begin{pmatrix}3\\4\\5\end{pmatrix}.`}</Eq>
            <p>（1）用 Gram–Schmidt 方法把它们正交化并单位化，得到一组标准正交基；</p>
            <p>
              （2）求 <M>{String.raw`\boldsymbol{\beta}=(5,10,15)^{T}`}</M> 在这组标准正交基下的坐标；
            </p>
            <p>（3）写出坐标展开式，并验证它等于 <M>{String.raw`\boldsymbol{\beta}`}</M>。</p>
          </>
        }
        idea={
          <>
            先正交化（每一步减去在已有正交向量上的投影），再单位化；标准正交基下，坐标就是目标向量与各基向量的内积。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>取 <M>{String.raw`\boldsymbol{u}_1=\boldsymbol{\alpha}_1=(3,4,0)^{T}`}</M>，则{' '}
              <M>{String.raw`\|\boldsymbol{u}_1\|=5`}</M>。接着
            </p>
            <Eq>{String.raw`\boldsymbol{u}_2=\boldsymbol{\alpha}_2-\frac{\boldsymbol{\alpha}_2\cdot\boldsymbol{u}_1}{\boldsymbol{u}_1\cdot\boldsymbol{u}_1}\boldsymbol{u}_1=(7,1,0)^{T}-\frac{25}{25}(3,4,0)^{T}=(4,-3,0)^{T}.`}</Eq>
            <p>
              然后
            </p>
            <Eq>{String.raw`\boldsymbol{u}_3=\boldsymbol{\alpha}_3-\frac{\boldsymbol{\alpha}_3\cdot\boldsymbol{u}_1}{\boldsymbol{u}_1\cdot\boldsymbol{u}_1}\boldsymbol{u}_1-\frac{\boldsymbol{\alpha}_3\cdot\boldsymbol{u}_2}{\boldsymbol{u}_2\cdot\boldsymbol{u}_2}\boldsymbol{u}_2=(3,4,5)^{T}-\frac{25}{25}(3,4,0)^{T}-\frac{0}{25}(4,-3,0)^{T}=(0,0,5)^{T}.`}</Eq>
            <p>
              三个正交向量的长度都为 <M>5</M>，单位化得
            </p>
            <Eq>{String.raw`\boldsymbol{e}_1=\begin{pmatrix}\frac35\\[2pt]\frac45\\[2pt]0\end{pmatrix},\quad \boldsymbol{e}_2=\begin{pmatrix}\frac45\\[2pt]-\frac35\\[2pt]0\end{pmatrix},\quad \boldsymbol{e}_3=\begin{pmatrix}0\\0\\1\end{pmatrix}.`}</Eq>
            <p>
              <M>{String.raw`\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3`}</M> 两两正交且都是单位向量，所以是 <M>{String.raw`\mathbb{R}^{3}`}</M> 的一组标准正交基。
            </p>
            <p>
              <strong>（2）</strong>设 <M>{String.raw`\boldsymbol{\beta}=c_1\boldsymbol{e}_1+c_2\boldsymbol{e}_2+c_3\boldsymbol{e}_3`}</M>。因为 <M>{String.raw`\boldsymbol{e}_i`}</M> 是标准正交基，
            </p>
            <Eq>{String.raw`c_1=\boldsymbol{\beta}\cdot\boldsymbol{e}_1=\frac{5\cdot3+10\cdot4}{5}=11,`}</Eq>
            <Eq>{String.raw`c_2=\boldsymbol{\beta}\cdot\boldsymbol{e}_2=\frac{5\cdot4+10\cdot(-3)}{5}=-2,\qquad c_3=\boldsymbol{\beta}\cdot\boldsymbol{e}_3=15.`}</Eq>
            <p>
              所以 <M>{String.raw`\boldsymbol{\beta}`}</M> 在标准正交基{' '}
              <M>{String.raw`\{\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3\}`}</M> 下的坐标为 <M>{String.raw`(11,-2,15)^{T}`}</M>。
            </p>
            <p>
              <strong>（3）</strong>坐标展开为
            </p>
            <Eq>{String.raw`\boldsymbol{\beta}=11\boldsymbol{e}_1-2\boldsymbol{e}_2+15\boldsymbol{e}_3=11\begin{pmatrix}\frac35\\[2pt]\frac45\\[2pt]0\end{pmatrix}-2\begin{pmatrix}\frac45\\[2pt]-\frac35\\[2pt]0\end{pmatrix}+15\begin{pmatrix}0\\0\\1\end{pmatrix}=\begin{pmatrix}5\\10\\15\end{pmatrix}.`}</Eq>
            <p>验证成立。</p>
          </>
        }
        keyPoint={
          <>
            正交基下坐标公式分母是 <M>{String.raw`\boldsymbol{u}_i\cdot\boldsymbol{u}_i`}</M>，标准正交基下分母为 1，坐标就是内积。正交化保持张成空间，单位化只改变长度。
          </>
        }
        pitfall={
          <>
            Gram–Schmidt 中要用已经正交化的 <M>{String.raw`\boldsymbol{u}_1,\boldsymbol{u}_2`}</M> 去减，不能拿原始向量 <M>{String.raw`\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2`}</M> 去减；正交化完不要忘记单位化。若正交化过程中出现零向量，说明原向量组线性相关。
          </>
        }
        method={
          <>
            正交化 → 单位化 → 用内积算坐标。若基已经标准正交，坐标就是内积；若只是一般正交基，每个坐标还要除以该基向量的长度平方。
          </>
        }
      />

      <Example
        label="例 3.36"
        title="秩的不等式：用列向量组和行向量组说理"
        tag="证明"
        problem={
          <>
            <p>设 <M>A</M> 为 <M>{String.raw`m\times n`}</M> 矩阵，<M>B</M> 为 <M>{String.raw`n\times s`}</M> 矩阵。</p>
            <p>（1）证明 <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>；</p>
            <p>（2）若 <M>A</M> 的列向量组线性无关，证明 <M>{String.raw`r(AB)=r(B)`}</M>；</p>
            <p>（3）举例说明（2）中的条件不能去掉。</p>
          </>
        }
        idea={
          <>
            列向量视角控制 <M>{String.raw`r(A)`}</M>，行向量视角控制 <M>{String.raw`r(B)`}</M>。证明等号时，用“<M>A</M> 的列向量组线性无关”推出{' '}
            <M>{String.raw`A\boldsymbol{y}=\boldsymbol{0}\Rightarrow\boldsymbol{y}=\boldsymbol{0}`}</M>，再比较两边的列关系。
          </>
        }
        solution={
          <>
            <p>
              <strong>（1）</strong>记 <M>{String.raw`A=(\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_n)`}</M>，<M>{String.raw`B=(b_{jk})`}</M>，其第 <M>j</M> 列为{' '}
              <M>{String.raw`\boldsymbol{\beta}_j=(b_{1j},\ldots,b_{nj})^{T}`}</M>。则 <M>AB</M> 的第 <M>j</M> 列为
            </p>
            <Eq>{String.raw`A\boldsymbol{\beta}_j=b_{1j}\boldsymbol{\alpha}_1+b_{2j}\boldsymbol{\alpha}_2+\cdots+b_{nj}\boldsymbol{\alpha}_n.`}</Eq>
            <p>
              所以 <M>AB</M> 的列向量组可由 <M>A</M> 的列向量组线性表示，由“可由另一组表示 ⇒ 秩不超过另一组秩”得{' '}
              <M>{String.raw`r(AB)\le r(A)`}</M>。
            </p>
            <p>
              同理，<M>AB</M> 的第 <M>i</M> 行是 <M>B</M> 的行向量组的线性组合：
              <M>{String.raw`(\text{AB 的第 }i\text{ 行})=\sum_{k=1}^{n}a_{ik}(\text{B 的第 }k\text{ 行})`}</M>。
              所以 <M>AB</M> 的行向量组可由 <M>B</M> 的行向量组线性表示，从而 <M>{String.raw`r(AB)\le r(B)`}</M>。
              因此 <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>。
            </p>
            <p>
              <strong>（2）</strong>设 <M>B</M> 的列向量组为 <M>{String.raw`\boldsymbol{\beta}_1,\ldots,\boldsymbol{\beta}_s`}</M>。因为 <M>A</M> 的列向量组线性无关，
              <M>{String.raw`A\boldsymbol{y}=\boldsymbol{0}\Rightarrow\boldsymbol{y}=\boldsymbol{0}`}</M>。
            </p>
            <p>
              取 <M>B</M> 的列向量组的一个极大无关组 <M>{String.raw`\boldsymbol{\beta}_{j_1},\ldots,\boldsymbol{\beta}_{j_r}`}</M>，其中{' '}
              <M>{String.raw`r=r(B)`}</M>。若
            </p>
            <Eq>{String.raw`c_1A\boldsymbol{\beta}_{j_1}+\cdots+c_rA\boldsymbol{\beta}_{j_r}=\boldsymbol{0},`}</Eq>
            <p>
              则 <M>{String.raw`A(c_1\boldsymbol{\beta}_{j_1}+\cdots+c_r\boldsymbol{\beta}_{j_r})=\boldsymbol{0}`}</M>，由 <M>A</M> 列向量组线性无关得{' '}
              <M>{String.raw`c_1\boldsymbol{\beta}_{j_1}+\cdots+c_r\boldsymbol{\beta}_{j_r}=\boldsymbol{0}`}</M>。再由这 <M>r</M> 个 <M>B</M> 的列向量线性无关得{' '}
              <M>{String.raw`c_1=\cdots=c_r=0`}</M>。因此 <M>{String.raw`A\boldsymbol{\beta}_{j_1},\ldots,A\boldsymbol{\beta}_{j_r}`}</M> 线性无关。
            </p>
            <p>
              又因为每个 <M>{String.raw`\boldsymbol{\beta}_j`}</M> 都可由极大无关组表示，两边左乘 <M>A</M> 可知每个{' '}
              <M>{String.raw`A\boldsymbol{\beta}_j`}</M> 都可由 <M>{String.raw`A\boldsymbol{\beta}_{j_1},\ldots,A\boldsymbol{\beta}_{j_r}`}</M> 线性表示，
              而这些都是 <M>AB</M> 的列。所以 <M>AB</M> 的列向量组的秩等于 <M>r</M>，即{' '}
              <M>{String.raw`r(AB)=r=r(B)`}</M>。
            </p>
            <p>
              <strong>（3）</strong>取
            </p>
            <Eq>{String.raw`A=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad B=\begin{pmatrix}0&0\\1&1\end{pmatrix}.`}</Eq>
            <p>
              则 <M>{String.raw`r(A)=1<2`}</M>（<M>A</M> 的列向量组线性相关），<M>r(B)=1</M>，而{' '}
              <M>{String.raw`AB=O`}</M>，<M>{String.raw`r(AB)=0\ne r(B)`}</M>。这说明“<M>A</M> 的列向量组线性无关”这一条件不能去掉。
            </p>
            <p>
              类似地，若 <M>B</M> 的行向量组线性无关，由行向量视角可得 <M>{String.raw`r(AB)=r(A)`}</M>。
            </p>
          </>
        }
        keyPoint={
          <>
            <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M> 的两个上界分别来自列表示（控 <M>A</M>）和行表示（控 <M>B</M>）；等号条件对应“<M>A</M> 列满秩”或“<M>B</M> 行满秩”，别和“行满秩/列满秩”混用。
          </>
        }
        pitfall={
          <>
            只证明 <M>{String.raw`r(AB)\le r(A)`}</M> 就结束；或把 <M>{String.raw`AB=O`}</M> 当成 <M>A=O</M> 或 <M>B=O</M>。另外，<M>{String.raw`r(A)=n`}</M> 表示 <M>A</M> 的<strong>列</strong>向量组线性无关，不是行向量组。
          </>
        }
        method={
          <>
            秩的证明：<strong>列向量组互相表示看列秩，行向量组互相表示看行秩，再用行秩 = 列秩</strong>；要证等号，把满秩翻译成“齐次关系只有零解”，再说明两边的列关系一一对应。
          </>
        }
      />

      <ExamNote title="步骤分：向量题按这四步写，依据一眼可见">
        <p>
          <strong>先交代对象与排列：</strong>写“以 <M>{String.raw`\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m`}</M> 为列作矩阵 <M>A</M>”，再写“对 <M>A</M> 作初等行变换”。
          不要只写一个秩的结果，否则阅卷老师看不到你的依据。
        </p>
        <p>
          <strong>变换写主要步骤：</strong>行变换用 <M>{String.raw`r_i+r_j`}</M>、<M>{String.raw`r_i\leftrightarrow r_j`}</M> 标出；含参数时写清“当 <M>{String.raw`a=\cdots`}</M> 时”“当 <M>{String.raw`a\ne\cdots`}</M> 时”，最后写“综上”。
        </p>
        <p>
          <strong>结果要落回原对象：</strong>“主元列是第 <M>i,j</M> 列，所以原向量组中第 <M>i,j</M> 个向量构成一个极大无关组；秩为 <M>{String.raw`\cdots`}</M>”；“表示系数为 <M>{String.raw`\cdots`}</M>”。
          坐标题则写“所以 <M>{String.raw`\boldsymbol{\gamma}=x_1\boldsymbol{b}_1+\cdots+x_r\boldsymbol{b}_r`}</M>”。
        </p>
        <p>
          <strong>条件与回代：</strong>基要写“无关 + 生成”；坐标算完代回；证明题先写条件“因为 <M>A</M> 列满秩，所以 <M>{String.raw`A\boldsymbol{y}=0\Rightarrow\boldsymbol{y}=0`}</M>”，再推出结论。
        </p>
      </ExamNote>

      <ExamNote title="交卷前 60 秒检查清单">
        <ul>
          <li>
            <strong>排列：</strong>向量是否同维？是否按列排成矩阵？“向量个数”和“维数”有没有混用？
          </li>
          <li>
            <strong>主元列：</strong>极大无关组是否回到了原向量组的列标号？非主元列的表示系数是否从行最简形读出、符号是否核对？
          </li>
          <li>
            <strong>含参数：</strong>每个因子都讨论了吗？每个零点都代回检查秩了吗？最后有“综上”吗？
          </li>
          <li>
            <strong>概念：</strong>“相关”是否只用了“至少有一个”？“等价”是否两个方向都写了？“等秩”有没有误当成“等价”？
          </li>
          <li>
            <strong>基与坐标：</strong>基是否同时“无关 + 生成”？坐标是否代回？有没有把坐标与向量本身的分量混淆？
          </li>
          <li>
            <strong>正交与非零：</strong>Gram–Schmidt 是否每一步都减去了所有已得正交向量的投影？是否单位化？零向量是否被误放进正交组？
          </li>
        </ul>
      </ExamNote>

      <h3>三、本章自测与下一步</h3>

      <p>
        下面的 5 道题覆盖含参数相关性、向量组的秩、概念辨析、基与坐标、秩的不等式。建议闭卷限时 20 分钟完成，再对照解析。
        如果集中在“含参数”或“极大无关组”上出错，回到五层训练的 L3–L4 补练；如果整体顺利，可以直接进入综合测试。
      </p>

      <Quiz
        eyebrow="随堂检验 · §3.5"
        title="综合演练：五道题检查“识别信号”"
        intro="这些题覆盖本章主线；独立完成后，再回到对应例题复盘。"
        questions={questions}
      />

      <Connection label="把第三章接到第四、五章">
        <p>
          第四章会把第三章的语言升级：线性方程组 <M>{String.raw`Ax=\boldsymbol{b}`}</M> 有解，当且仅当 <M>{String.raw`\boldsymbol{b}`}</M> 可由 <M>A</M> 的列向量组线性表示；
          解的结构由 <M>A</M> 的秩决定；齐次方程组 <M>{String.raw`Ax=\boldsymbol{0}`}</M> 的非零解，就是列向量组的一个非平凡线性关系。你现在练的“主元列、自由列、表示系数”，到那时会变成“主元变量、自由变量、通解”。
        </p>
        <p>
          第五章求特征向量时，又会遇到 <M>{String.raw`(\lambda E-A)x=\boldsymbol{0}`}</M> 这样的齐次方程组，并讨论特征向量的线性无关性；
          正交对角化会再次用到正交基与 Gram–Schmidt。第三章的“相关、秩、基、坐标、正交”会一直贯穿到那里。
        </p>
      </Connection>

      <KeyTakeaway
        title="第三章带走这六句"
        points={[
          <>
            <strong>关系 → 数量 → 坐标：</strong>能互相表示吗？有没有冗余？留下最多几个？用这组向量怎样表示其他向量？这就是第三章的主线。
          </>,
          <>
            <strong>秩三合一：</strong>行秩 = 列秩 = 矩阵秩，且 <M>{String.raw`r(A^{T})=r(A)`}</M>；向量组的秩 = 以向量为列的矩阵的秩。
          </>,
          <>
            <strong>极大无关组不唯一：</strong>个数（秩）唯一；把向量按列排矩阵，化行最简形，主元列给出一个极大无关组，非主元列系数读出其余表示。
          </>,
          <>
            <strong>相关与等价：</strong>相关只保证至少一个向量可由其余表示；等价要求双向表示；等价 ⇒ 秩相等，但等秩推不出等价。
          </>,
          <>
            <strong>基与坐标：</strong>基 = 线性无关 + 生成；维数唯一，基不唯一；固定基下坐标唯一，换基必须重新解方程。
          </>,
          <>
            <strong>正交与证明：</strong>非零正交组必无关，Gram–Schmidt 逐次减投影再单位化；证明秩的关系时，把条件翻译成“列/行向量组的线性表示”与“线性无关”。
          </>,
        ]}
      />

      <p>
        接下来把方法变成分数：先按章节做五层训练查漏补缺，再用带计时的综合测试模拟一次闭卷；如果想回看知识结构，可以随时返回目录。
      </p>

      <div className="chapter-end-actions">
        <Link to="/chapter/3/practice" className="btn btn--primary btn--large">
          进入第三章五层训练
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link to="/chapter/3/exam" className="btn btn--outline btn--large">
          第三章综合测试 · 100 分
        </Link>
      </div>

      <p>
        <Link to="/contents" className="text-link">
          回到目录，回看第三章知识结构与各节例题
        </Link>
        。
      </p>
    </>
  );
}
