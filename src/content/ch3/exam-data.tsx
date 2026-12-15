import type { TimedExamData } from '@/components/exam/types';
import { Eq, M } from '@/components/ui/Tex';

export const EXAM3: TimedExamData = {
  kicker: 'Chapter 03 · Timed test',
  title: '第三章综合测试',
  durationMinutes: 120,
  totalPoints: 100,
  parts: [
    {
      id: 'choice',
      label: '一',
      title: '选择题',
      instructions: (
        <p>
          共 7 小题，每小题 4 分，共 28 分。每小题只有一个正确答案；请把答案填在题号后。建议控制在 15 分钟内。
        </p>
      ),
      questions: [
        {
          id: 'ch3-exam-c1',
          type: 'choice',
          points: 4,
          topic: '线性无关 · 线性组合',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，则下列向量组中线性无关的是（　）。
              </p>
            </>
          ),
          options: [
            <>
              <M>{String.raw`\alpha_1+\alpha_2,\ \alpha_2+\alpha_3,\ \alpha_3+\alpha_1`}</M>
            </>,
            <>
              <M>{String.raw`\alpha_1-\alpha_2,\ \alpha_2-\alpha_3,\ \alpha_3-\alpha_1`}</M>
            </>,
            <>
              <M>{String.raw`\alpha_1+\alpha_2,\ \alpha_2+\alpha_3,\ \alpha_1+2\alpha_2+\alpha_3`}</M>
            </>,
            <>
              <M>{String.raw`\alpha_1+2\alpha_2,\ 2\alpha_2+3\alpha_3,\ \alpha_1+4\alpha_2+3\alpha_3`}</M>
            </>,
          ],
          correct: 0,
          explanation: (
            <>
              <p>
                A：设 <M>{String.raw`k_1(\alpha_1+\alpha_2)+k_2(\alpha_2+\alpha_3)+k_3(\alpha_3+\alpha_1)=0`}</M>，整理得
              </p>
              <Eq>{String.raw`(k_1+k_3)\alpha_1+(k_1+k_2)\alpha_2+(k_2+k_3)\alpha_3=0.`}</Eq>
              <p>
                由 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，得{' '}
                <M>{String.raw`k_1+k_3=0,\ k_1+k_2=0,\ k_2+k_3=0`}</M>，只有零解，所以 A 组线性无关。
              </p>
              <p>
                B：三个向量之和为 <M>0</M>，线性相关。C：第三个向量等于前两个向量之和，线性相关。D：第三个向量也等于前两个向量之和，
                线性相关。选 A。
              </p>
            </>
          ),
          pitfall: (
            <>
              判断组合后的向量组是否线性无关，要回到定义设系数，或写出系数矩阵看行列式是否非零；不能只凭“每个向量都不为零”下结论。
            </>
          ),
        },
        {
          id: 'ch3-exam-c2',
          type: 'choice',
          points: 4,
          topic: '线性表示 · 唯一性',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，<M>{String.raw`\beta`}</M> 可由{' '}
                <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性表示，则（　）。
              </p>
            </>
          ),
          options: [
            <>
              <M>{String.raw`\beta`}</M> 必可由 <M>{String.raw`\alpha_1,\alpha_2`}</M> 线性表示。
            </>,
            <>
              <M>{String.raw`\beta`}</M> 的表示系数必不唯一。
            </>,
            <>
              <M>{String.raw`\beta`}</M> 的表示系数必唯一。
            </>,
            <>
              <M>{String.raw`\alpha_1,\alpha_2,\alpha_3,\beta`}</M> 必线性无关。
            </>,
          ],
          correct: 2,
          explanation: (
            <>
              <p>
                设 <M>{String.raw`\beta=k_1\alpha_1+k_2\alpha_2+k_3\alpha_3`}</M>。若另有{' '}
                <M>{String.raw`\beta=l_1\alpha_1+l_2\alpha_2+l_3\alpha_3`}</M>，两式相减得{' '}
              </p>
              <Eq>{String.raw`(k_1-l_1)\alpha_1+(k_2-l_2)\alpha_2+(k_3-l_3)\alpha_3=0.`}</Eq>
              <p>
                由线性无关，<M>{String.raw`k_i=l_i`}</M>，所以表示系数唯一，C 正确。
              </p>
              <p>
                A 不一定：取 <M>{String.raw`\beta=\alpha_3`}</M> 即可说明。B 与 C 矛盾，且由上式表示系数确实唯一。
                D 错：<M>{String.raw`\beta`}</M> 可由 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 表示，说明四个向量线性相关。选 C。
              </p>
            </>
          ),
          pitfall: (
            <>
              表示系数的唯一性以“向量组线性无关”为前提；若向量组相关，表示系数可能不唯一。也要注意“可由整体表示”不等于“可由其中一部分表示”。
            </>
          ),
        },
        {
          id: 'ch3-exam-c3',
          type: 'choice',
          points: 4,
          topic: '极大无关组 · 秩',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,0,1)^{T},\ \alpha_2=(0,1,1)^{T},\ \alpha_3=(1,1,2)^{T},\ \alpha_4=(1,2,1)^{T}`}</M>，
                则下列结论正确的是（　）。
              </p>
            </>
          ),
          options: [
            <>
              <M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=2`}</M>，且 <M>{String.raw`\{\alpha_1,\alpha_2\}`}</M>{' '}
              是一个极大无关组。
            </>,
            <>
              <M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=3`}</M>，且 <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_4\}`}</M>{' '}
              是一个极大无关组。
            </>,
            <>
              <M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=3`}</M>，且 <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_3\}`}</M>{' '}
              是一个极大无关组。
            </>,
            <>
              <M>{String.raw`r(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=4`}</M>，且 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3,\alpha_4`}</M>{' '}
              线性无关。
            </>,
          ],
          correct: 1,
          explanation: (
            <>
              <p>
                注意到 <M>{String.raw`\alpha_3=(1,1,2)^{T}=\alpha_1+\alpha_2`}</M>，所以整组秩不超过 3。
                再验证 <M>{String.raw`\alpha_1,\alpha_2,\alpha_4`}</M>：以它们为列的三阶行列式为
              </p>
              <Eq>{String.raw`\begin{vmatrix}1&0&1\\0&1&2\\1&1&1\end{vmatrix}
              =1\cdot(1\cdot1-2\cdot1)+1\cdot(0\cdot1-1\cdot1)=-2\ne0,`}</Eq>
              <p>
                所以 <M>{String.raw`\alpha_1,\alpha_2,\alpha_4`}</M> 线性无关，整组的秩为 3，它们是极大无关组。选 B。
                由于 <M>{String.raw`\alpha_3`}</M> 可由 <M>{String.raw`\alpha_1,\alpha_2`}</M> 表示，含 <M>{String.raw`\alpha_3`}</M> 的 C
                不对；秩为 3 也排除 A、D。
              </p>
            </>
          ),
          pitfall: (
            <>
              先找明显的线性关系（本题 <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>）。极大无关组不唯一，不能说“前三个”或“任意三个”就是；
              验证无关时要用行列式或行最简形。
            </>
          ),
        },
        {
          id: 'ch3-exam-c4',
          type: 'choice',
          points: 4,
          topic: '生成子空间的维数',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`W=L(\beta_1,\beta_2,\beta_3)`}</M>，其中{' '}
                <M>{String.raw`\beta_1=(1,2,3)^{T},\ \beta_2=(2,4,6)^{T},\ \beta_3=(1,0,1)^{T}`}</M>，则{' '}
                <M>{String.raw`\dim W=`}</M>（　）。
              </p>
            </>
          ),
          options: [
            <><M>1</M></>,
            <><M>2</M></>,
            <><M>3</M></>,
            <><M>0</M></>,
          ],
          correct: 1,
          explanation: (
            <>
              <p>
                <M>{String.raw`\beta_2=2\beta_1`}</M> 是多余向量；<M>{String.raw`\beta_1`}</M> 与{' '}
                <M>{String.raw`\beta_3`}</M> 不成比例（看第一个分量与第二个分量即可），所以它们线性无关，生成子空间的维数为 2。
              </p>
              <p>
                生成子空间的维数等于生成向量组的秩，而该向量组中只有 2 个线性无关的方向。选 B。
              </p>
            </>
          ),
          pitfall: (
            <>
              生成子空间的维数是“秩”，不是“写出的向量个数”；<M>{String.raw`\beta_2`}</M> 是 <M>{String.raw`\beta_1`}</M>{' '}
              的倍数，不增加维数。
            </>
          ),
        },
        {
          id: 'ch3-exam-c5',
          type: 'choice',
          points: 4,
          topic: '基与坐标',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`b_1=(2,1)^{T},\ b_2=(1,1)^{T}`}</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的一组基，则向量{' '}
                <M>{String.raw`v=(4,3)^{T}`}</M> 在该基下的坐标为（　）。
              </p>
            </>
          ),
          options: [
            <><M>{String.raw`(1,2)^{T}`}</M></>,
            <><M>{String.raw`(2,1)^{T}`}</M></>,
            <><M>{String.raw`(1,1)^{T}`}</M></>,
            <><M>{String.raw`(2,-1)^{T}`}</M></>,
          ],
          correct: 0,
          explanation: (
            <>
              <p>
                设 <M>{String.raw`v=c_1b_1+c_2b_2`}</M>。比较分量得
              </p>
              <Eq>{String.raw`\begin{cases}2c_1+c_2=4,\\c_1+c_2=3,\end{cases}`}</Eq>
              <p>
                两式相减得 <M>{String.raw`c_1=1`}</M>，再得 <M>{String.raw`c_2=2`}</M>。回验：
                <M>{String.raw`1\cdot(2,1)^{T}+2\cdot(1,1)^{T}=(4,3)^{T}=v`}</M>。坐标为 <M>{String.raw`(1,2)^{T}`}</M>，选 A。
              </p>
            </>
          ),
          pitfall: (
            <>
              坐标与基向量的顺序一一对应；不要与向量本身的分量 <M>{String.raw`(4,3)`}</M> 混淆。求出后应回代 <M>{String.raw`c_1b_1+c_2b_2=v`}</M>。
            </>
          ),
        },
        {
          id: 'ch3-exam-c6',
          type: 'choice',
          points: 4,
          topic: '施密特正交化',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,1,0)^{T},\ \alpha_2=(1,0,1)^{T}`}</M>。令 <M>{String.raw`\beta_1=\alpha_1`}</M>，
                <M>{String.raw`\beta_2=\alpha_2-k\beta_1`}</M>。若 <M>{String.raw`\beta_2\perp\beta_1`}</M>，则{' '}
                <M>k=</M>（　）。
              </p>
            </>
          ),
          options: [
            <><M>{String.raw`\dfrac12`}</M></>,
            <><M>{String.raw`-\dfrac12`}</M></>,
            <><M>1</M></>,
            <><M>2</M></>,
          ],
          correct: 0,
          explanation: (
            <>
              <p>
                由正交条件 <M>{String.raw`(\alpha_2-k\beta_1)\cdot\beta_1=0`}</M> 得
              </p>
              <Eq>{String.raw`k=\frac{\alpha_2\cdot\beta_1}{\beta_1\cdot\beta_1}
              =\frac{1\cdot1+0\cdot1+1\cdot0}{1^2+1^2+0^2}=\frac12.`}</Eq>
              <p>
                此时 <M>{String.raw`\beta_2=\alpha_2-\frac12\alpha_1=(\frac12,-\frac12,1)^{T}`}</M>，与{' '}
                <M>{String.raw`\beta_1`}</M> 的内积为 0。选 A。
              </p>
            </>
          ),
          pitfall: (
            <>
              投影系数是 <M>{String.raw`\dfrac{\alpha_2\cdot\beta_1}{\beta_1\cdot\beta_1}`}</M>，分母是{' '}
              <M>{String.raw`\beta_1\cdot\beta_1`}</M>（等于 2），不是 <M>{String.raw`\alpha_2\cdot\beta_1`}</M> 或 1。
            </>
          ),
        },
        {
          id: 'ch3-exam-c7',
          type: 'choice',
          points: 4,
          topic: '行秩与列秩',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 <M>{String.raw`3\times4`}</M> 矩阵，且 <M>{String.raw`r(A)=2`}</M>，则下列结论一定正确的是（　）。
              </p>
            </>
          ),
          options: [
            <>行向量组的秩为 2，列向量组的秩不一定为 2。</>,
            <>行向量组的秩与列向量组的秩都等于 2。</>,
            <>
              <M>A</M> 的任意两行都线性无关。
            </>,
            <>
              <M>A</M> 的任意两列都线性无关。
            </>,
          ],
          correct: 1,
          explanation: (
            <>
              <p>
                对任意矩阵 <M>A</M>，行秩等于列秩，都等于 <M>{String.raw`r(A)`}</M>，所以行向量组与列向量组的秩都等于 2，B 正确。
              </p>
              <p>
                C、D 不一定：秩为 2 只说明存在 2 个线性无关的行（或列），并不说明任意两行（或任意两列）都无关。
              </p>
            </>
          ),
          pitfall: (
            <>
              秩描述的是“最大无关组的大小”，不是“每一组”的大小；不要从 <M>{String.raw`r(A)=2`}</M> 推出任意两行/两列都无关。
            </>
          ),
        },
      ],
    },
    {
      id: 'fill',
      label: '二',
      title: '填空题',
      instructions: (
        <p>
          共 5 小题，每小题 4 分，共 20 分。请把最终结果填在横线上；数值可填整数、小数或分数，表达式用 <M>n</M> 表示，矩阵按行填入。
        </p>
      ),
      questions: [
        {
          id: 'ch3-exam-f1',
          type: 'fill',
          points: 4,
          topic: '含参数的相关性',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,1,1)^{T},\ \alpha_2=(1,2,a)^{T},\ \alpha_3=(2,3,3)^{T}`}</M>。若{' '}
                <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性相关，则 <M>a=</M>{' '}
                <M>{String.raw`\underline{\quad}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f1',
              kind: 'numeric',
              points: 4,
              answer: 2,
              label: '填数值',
              prefix: <M>{String.raw`a=`}</M>,
            },
          ],
          explanation: (
            <>
              <p>
                三个 <M>{String.raw`\mathbb{R}^3`}</M> 中的向量线性相关，当且仅当它们组成的行列式为 0。以它们为列：
              </p>
              <Eq>{String.raw`\begin{vmatrix}1&1&2\\1&2&3\\1&a&3\end{vmatrix}
              =1\cdot(2\cdot3-3a)-1\cdot(1\cdot3-3\cdot1)+2\cdot(1\cdot a-2\cdot1)=2-a.`}</Eq>
              <p>
                令 <M>2-a=0</M>，得 <M>a=2</M>。此时 <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>，确实线性相关。
              </p>
            </>
          ),
          pitfall: (
            <>
              注意向量是按<strong>列</strong>排成矩阵的；展开时第二项前面的负号容易漏。不能只由“有一个参数”就默认行列式恒为零。
            </>
          ),
        },
        {
          id: 'ch3-exam-f2',
          type: 'fill',
          points: 4,
          topic: '线性关系',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,0,1)^{T},\ \alpha_2=(0,1,1)^{T},\ \alpha_3=(1,1,2)^{T}`}</M>。
                存在不全为零的 <M>{String.raw`k_1,k_2,k_3`}</M> 使{' '}
                <M>{String.raw`k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0`}</M>。若规定 <M>{String.raw`k_3=1`}</M>，则{' '}
                <M>{String.raw`(k_1,k_2,k_3)^{T}=`}</M> <M>{String.raw`\underline{\quad}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f2',
              kind: 'matrix',
              points: 4,
              rows: 3,
              cols: 1,
              answer: [[1], [1], [-1]],
              label: '填写 (k₁,k₂,k₃)ᵀ',
              prefix: <M>{String.raw`(k_1,k_2,k_3)^{T}=`}</M>,
            },
          ],
          explanation: (
            <>
              <p>
                直接观察：<M>{String.raw`\alpha_1+\alpha_2=(1,1,2)^{T}=\alpha_3`}</M>，所以
              </p>
              <Eq>{String.raw`\alpha_1+\alpha_2-\alpha_3=0.`}</Eq>
              <p>
                与 <M>{String.raw`k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0`}</M> 比较，取 <M>{String.raw`k_3=1`}</M> 得{' '}
                <M>{String.raw`(k_1,k_2,k_3)=(1,1,-1)`}</M>。
              </p>
            </>
          ),
          pitfall: (
            <>
              线性关系整体乘非零数仍是线性关系，所以关系式不唯一；本题用 <M>{String.raw`k_3=1`}</M> 固定了它。填完后应检验{' '}
              <M>{String.raw`\alpha_1+\alpha_2-\alpha_3=0`}</M>。
            </>
          ),
        },
        {
          id: 'ch3-exam-f3',
          type: 'fill',
          points: 4,
          topic: '矩阵的秩与转置',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`A=\begin{pmatrix}1&2&0&1\\2&4&1&3\\3&6&1&4\end{pmatrix}`}</M>，则 <M>{String.raw`r(A)=`}</M>{' '}
                <M>{String.raw`\underline{\quad}`}</M>，<M>{String.raw`r(A^{T})=`}</M> <M>{String.raw`\underline{\quad}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f3',
              kind: 'multiNumeric',
              points: 4,
              label: '填两个秩',
              blanks: [
                { answer: 2, prefix: <M>{String.raw`r(A)=`}</M>, placeholder: '填数值' },
                { answer: 2, prefix: <M>{String.raw`r(A^{T})=`}</M>, placeholder: '填数值' },
              ],
            },
          ],
          explanation: (
            <>
              <p>
                作初等行变换：
              </p>
              <Eq>{String.raw`A\xrightarrow{\substack{r_2-2r_1\\ r_3-3r_1}}
              \begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&1&1\end{pmatrix}
              \xrightarrow{r_3-r_2}
              \begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&0&0\end{pmatrix}.`}</Eq>
              <p>
                非零行有 2 行，所以 <M>{String.raw`r(A)=2`}</M>。转置不改变矩阵的秩，所以 <M>{String.raw`r(A^{T})=r(A)=2`}</M>。
              </p>
            </>
          ),
          pitfall: (
            <>
              行秩与列秩相等，转置不改变秩；不要因为 <M>A</M> 是 <M>{String.raw`3\times4`}</M> 就填 3 或 4，也不要只看非零行的个数而不作行变换。
            </>
          ),
        },
        {
          id: 'ch3-exam-f4',
          type: 'fill',
          points: 4,
          topic: '施密特正交化',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,1,1)^{T},\ \alpha_2=(1,0,1)^{T}`}</M>，令 <M>{String.raw`\beta_1=\alpha_1`}</M>，{' '}
                <M>{String.raw`\beta_2=\alpha_2-\dfrac{\alpha_2\cdot\beta_1}{\beta_1\cdot\beta_1}\beta_1`}</M>。
                则 <M>{String.raw`\beta_2`}</M> 的三个分量依次为 <M>{String.raw`\underline{\quad}`}</M>、
                <M>{String.raw`\underline{\quad}`}</M>、<M>{String.raw`\underline{\quad}`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f4',
              kind: 'multiNumeric',
              points: 4,
              label: '填 β₂ 的三个分量',
              blanks: [
                { answer: 1 / 3, prefix: <span>第一分量</span>, placeholder: '可填分数' },
                { answer: -2 / 3, prefix: <span>第二分量</span>, placeholder: '可填分数' },
                { answer: 1 / 3, prefix: <span>第三分量</span>, placeholder: '可填分数' },
              ],
            },
          ],
          explanation: (
            <>
              <p>
                计算 <M>{String.raw`\alpha_2\cdot\beta_1=1\cdot1+0\cdot1+1\cdot1=2`}</M>，<M>{String.raw`\beta_1\cdot\beta_1=1^2+1^2+1^2=3`}</M>，
                投影系数为 <M>{String.raw`\dfrac23`}</M>。于是
              </p>
              <Eq>{String.raw`\beta_2=\alpha_2-\frac23\beta_1
              =(1,0,1)-\frac23(1,1,1)=\left(\frac13,-\frac23,\frac13\right).`}</Eq>
              <p>
                回验：<M>{String.raw`\beta_2\cdot\beta_1=\dfrac13-\dfrac23+\dfrac13=0`}</M>，确与 <M>{String.raw`\beta_1`}</M> 正交。
              </p>
            </>
          ),
          pitfall: (
            <>
              投影系数分母是 <M>{String.raw`\beta_1\cdot\beta_1=3`}</M>，不是 <M>{String.raw`\alpha_2\cdot\alpha_2=2`}</M>；
              用 <M>{String.raw`\beta_2\cdot\beta_1=0`}</M> 回验，能及时发现分母用错。
            </>
          ),
        },
        {
          id: 'ch3-exam-f5',
          type: 'fill',
          points: 4,
          topic: '线性相关与秩',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>A</M> 为 <M>n</M> 阶方阵（<M>{String.raw`n\ge2`}</M>）。若 <M>A</M> 的列向量组线性相关，则{' '}
                <M>{String.raw`r(A)`}</M> 的最大可能值为 <M>{String.raw`\underline{\quad}`}</M>（用 <M>n</M> 表示）。
              </p>
            </>
          ),
          fields: [
            {
              id: 'f5',
              kind: 'expression',
              points: 4,
              expected: 'n-1',
              prefix: <span>最大值为 </span>,
              placeholder: '用 n 表示，如 n-1',
              hint: (
                <>
                  用 <M>n</M> 表示；支持 + − × ÷、乘方 ^、括号与隐式乘法。
                </>
              ),
              answerText: <M>{String.raw`n-1`}</M>,
            },
          ],
          explanation: (
            <>
              <p>
                <M>A</M> 的 <M>n</M> 个列向量线性相关，说明列向量组的秩小于 <M>n</M>，即 <M>{String.raw`r(A)\le n-1`}</M>。
                取 <M>{String.raw`A=\operatorname{diag}(1,\ldots,1,0)`}</M>（有 <M>{String.raw`n-1`}</M> 个 1）时，
                列向量组线性相关且 <M>{String.raw`r(A)=n-1`}</M>，所以最大可能值为 <M>{String.raw`n-1`}</M>。
              </p>
            </>
          ),
          pitfall: (
            <>
              列向量组有 <M>n</M> 个向量且线性相关，秩至多 <M>{String.raw`n-1`}</M>；反过来若列向量组线性无关，秩才为 <M>n</M>。
              不要把“最大可能值”理解成“一定等于”。
            </>
          ),
        },
      ],
    },
    {
      id: 'calc',
      label: '三',
      title: '计算题',
      instructions: (
        <p>
          共 4 小题，每小题 8 分，共 32 分。请在草稿纸上写出关键步骤，并把最终结果填入对应矩阵或空格；提交后可对照参考步骤与评分要点。
        </p>
      ),
      questions: [
        {
          id: 'ch3-exam-k1',
          type: 'calc',
          points: 8,
          topic: '秩与极大无关组',
          difficulty: '基础',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,2,1)^{T},\ \alpha_2=(2,1,0)^{T},\ \alpha_3=(3,3,1)^{T},\ \alpha_4=(1,1,1)^{T}`}</M>。
              </p>
              <p>（1）求向量组 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3,\alpha_4`}</M> 的秩；</p>
              <p>（2）把向量作为列排成矩阵，化行最简形，按主元列写出一个极大无关组，并把 <M>{String.raw`\alpha_3`}</M> 用该极大无关组线性表示。</p>
            </>
          ),
          fields: [
            {
              id: 'rank',
              kind: 'numeric',
              points: 4,
              answer: 3,
              label: '（1）秩',
              prefix: <M>{String.raw`r=`}</M>,
            },
            {
              id: 'coeff',
              kind: 'multiNumeric',
              points: 4,
              label: '（2）α₃ 在该极大无关组下的系数',
              blanks: [
                { answer: 1, prefix: <M>{String.raw`\alpha_1`}</M>, placeholder: '填系数' },
                { answer: 1, prefix: <M>{String.raw`\alpha_2`}</M>, placeholder: '填系数' },
                { answer: 0, prefix: <M>{String.raw`\alpha_4`}</M>, placeholder: '填系数' },
              ],
            },
          ],
          answer: (
            <>
              <p>
                （1）<M>{String.raw`r=3`}</M>；
              </p>
              <p>
                （2）主元列为第 1、2、4 列，<M>{String.raw`\{\alpha_1,\alpha_2,\alpha_4\}`}</M> 是一个极大无关组，且{' '}
                <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>，即系数为 <M>1,1,0</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                以向量为列构成矩阵
              </p>
              <Eq>{String.raw`A=\begin{pmatrix}1&2&3&1\\2&1&3&1\\1&0&1&1\end{pmatrix}.`}</Eq>
              <p>
                作初等行变换化为行最简形：
              </p>
              <Eq>{String.raw`A\ \xrightarrow{r_2-2r_1,\ r_3-r_1}\
              \begin{pmatrix}1&2&3&1\\0&-3&-3&-1\\0&-2&-2&0\end{pmatrix}
              \ \longrightarrow\
              \begin{pmatrix}1&0&1&0\\0&1&1&0\\0&0&0&1\end{pmatrix}.`}</Eq>
              <p>
                主元位于第 1、2、4 列，所以 <M>{String.raw`r(A)=3`}</M>，且主元列对应的{' '}
                <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_4\}`}</M> 是一个极大无关组。第 3 列的行最简形为{' '}
                <M>{String.raw`(1,1,0,0)^{T}`}</M>（这里指行最简形中第 3 列在非零行上的分量），所以
              </p>
              <Eq>{String.raw`\alpha_3=\alpha_1+\alpha_2+0\alpha_4=\alpha_1+\alpha_2.`}</Eq>
              <p>
                回验：<M>{String.raw`(1,2,1)^{T}+(2,1,0)^{T}=(3,3,1)^{T}=\alpha_3`}</M>。
              </p>
              <p>
                <strong>评分要点：</strong>正确按列排矩阵并化行最简形、读出主元列（3 分）；得出秩 3 与极大无关组{' '}
                <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_4\}`}</M>（2 分）；正确写出 <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M>（3 分）。
              </p>
            </>
          ),
          pitfall: (
            <>
              极大无关组要回到<strong>原向量组</strong>按主元列取，不能把行最简形中的列直接当成原向量；极大无关组不唯一，但本题明确按主元列取。
              RREF 第 3 列读出的是表示系数，不是新的向量。
            </>
          ),
        },
        {
          id: 'ch3-exam-k2',
          type: 'calc',
          points: 8,
          topic: '线性表示与向量组等价',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,2,1)^{T},\ \alpha_2=(2,1,0)^{T},\ \alpha_3=(1,0,1)^{T},\ \beta=(1,3,3)^{T}`}</M>。
              </p>
              <p>（1）求 <M>{String.raw`\beta`}</M> 在 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 下的坐标；</p>
              <p>（2）求 <M>{String.raw`\alpha_3`}</M> 在 <M>{String.raw`\alpha_1,\alpha_2,\beta`}</M> 下的坐标；</p>
              <p>（3）判断向量组 <M>{String.raw`\{\alpha_1,\alpha_2,\alpha_3\}`}</M> 与{' '}
                <M>{String.raw`\{\alpha_1,\alpha_2,\beta\}`}</M> 是否等价（等价填 1，不等价填 0）。</p>
            </>
          ),
          fields: [
            {
              id: 'beta-coord',
              kind: 'multiNumeric',
              points: 3,
              label: '（1）β 的坐标',
              blanks: [
                { answer: 2, prefix: <M>{String.raw`\alpha_1`}</M>, placeholder: '填系数' },
                { answer: -1, prefix: <M>{String.raw`\alpha_2`}</M>, placeholder: '填系数' },
                { answer: 1, prefix: <M>{String.raw`\alpha_3`}</M>, placeholder: '填系数' },
              ],
            },
            {
              id: 'alpha3-coord',
              kind: 'multiNumeric',
              points: 3,
              label: '（2）α₃ 的坐标',
              blanks: [
                { answer: -2, prefix: <M>{String.raw`\alpha_1`}</M>, placeholder: '填系数' },
                { answer: 1, prefix: <M>{String.raw`\alpha_2`}</M>, placeholder: '填系数' },
                { answer: 1, prefix: <M>{String.raw`\beta`}</M>, placeholder: '填系数' },
              ],
            },
            {
              id: 'equiv',
              kind: 'numeric',
              points: 2,
              answer: 1,
              label: '（3）是否等价（1/0）',
            },
          ],
          answer: (
            <>
              <p>
                （1）<M>{String.raw`\beta=2\alpha_1-\alpha_2+\alpha_3`}</M>，坐标为 <M>{String.raw`(2,-1,1)^{T}`}</M>；
              </p>
              <p>
                （2）<M>{String.raw`\alpha_3=-2\alpha_1+\alpha_2+\beta`}</M>，坐标为 <M>{String.raw`(-2,1,1)^{T}`}</M>；
              </p>
              <p>
                （3）两组等价，填 <M>1</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                <strong>（1）</strong>以 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 为列作矩阵，其行列式为{' '}
                <M>-4\ne0</M>，所以它们线性无关，<M>{String.raw`\beta`}</M> 的坐标唯一。解{' '}
                <M>{String.raw`\beta=c_1\alpha_1+c_2\alpha_2+c_3\alpha_3`}</M>，得
              </p>
              <Eq>{String.raw`\beta=2\alpha_1-\alpha_2+\alpha_3
              =2(1,2,1)^{T}-(2,1,0)^{T}+(1,0,1)^{T}=(1,3,3)^{T}.`}</Eq>
              <p>
                所以坐标为 <M>{String.raw`(2,-1,1)^{T}`}</M>。
              </p>
              <p>
                <strong>（2）</strong>由上式反解：
              </p>
              <Eq>{String.raw`\alpha_3=\beta-2\alpha_1+\alpha_2=-2\alpha_1+\alpha_2+\beta.`}</Eq>
              <p>
                故 <M>{String.raw`\alpha_3`}</M> 在 <M>{String.raw`\alpha_1,\alpha_2,\beta`}</M> 下的坐标为{' '}
                <M>{String.raw`(-2,1,1)^{T}`}</M>。
              </p>
              <p>
                <strong>（3）</strong>由（1），<M>{String.raw`\beta`}</M> 可由 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 表示，
                所以 <M>{String.raw`\alpha_1,\alpha_2,\beta`}</M> 可由 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 表示；
                由（2），<M>{String.raw`\alpha_3`}</M> 可由 <M>{String.raw`\alpha_1,\alpha_2,\beta`}</M> 表示，而{' '}
                <M>{String.raw`\alpha_1,\alpha_2`}</M> 本来就在第二组中，所以第一组也可由第二组表示。两组可以相互表示，故等价。
              </p>
              <p>
                <strong>评分要点：</strong>（1）正确求出坐标并给出验证（3 分）；（2）正确反解并写出坐标（3 分）；
                （3）说明双向表示并判断等价（2 分）。
              </p>
            </>
          ),
          pitfall: (
            <>
              求坐标时注意基的顺序；由 <M>{String.raw`\beta=2\alpha_1-\alpha_2+\alpha_3`}</M> 反解 <M>{String.raw`\alpha_3`}</M> 时要整体移项、符号一起变。
              判断等价必须双向表示，单向表示只能说明秩的不等式。
            </>
          ),
        },
        {
          id: 'ch3-exam-k3',
          type: 'calc',
          points: 8,
          topic: '子空间的基、维数与坐标',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,1,0)^{T},\ \alpha_2=(0,1,1)^{T},\ \alpha_3=(1,2,1)^{T}`}</M>，{' '}
                <M>{String.raw`W=L(\alpha_1,\alpha_2,\alpha_3)`}</M>。
              </p>
              <p>（1）求 <M>{String.raw`\dim W`}</M>；</p>
              <p>（2）判断 <M>{String.raw`\beta=(2,1,1)^{T}`}</M> 是否属于 <M>W</M>（属于填 1，不属于填 0）；</p>
              <p>（3）求 <M>{String.raw`\gamma=(2,1,-1)^{T}`}</M> 在基 <M>{String.raw`\alpha_1,\alpha_2`}</M> 下的坐标。</p>
            </>
          ),
          fields: [
            {
              id: 'dim',
              kind: 'numeric',
              points: 2,
              answer: 2,
              label: '（1）dim W',
              prefix: <M>{String.raw`\dim W=`}</M>,
            },
            {
              id: 'member',
              kind: 'numeric',
              points: 2,
              answer: 0,
              label: '（2）β∈W（1/0）',
            },
            {
              id: 'gamma-coord',
              kind: 'multiNumeric',
              points: 4,
              label: '（3）γ 的坐标',
              blanks: [
                { answer: 2, prefix: <M>{String.raw`\alpha_1`}</M>, placeholder: '填系数' },
                { answer: -1, prefix: <M>{String.raw`\alpha_2`}</M>, placeholder: '填系数' },
              ],
            },
          ],
          answer: (
            <>
              <p>
                （1）<M>{String.raw`\dim W=2`}</M>；
              </p>
              <p>
                （2）<M>{String.raw`\beta\notin W`}</M>，填 <M>0</M>；
              </p>
              <p>
                （3）<M>{String.raw`\gamma=2\alpha_1-\alpha_2`}</M>，坐标为 <M>{String.raw`(2,-1)^{T}`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                注意到 <M>{String.raw`\alpha_3=(1,2,1)^{T}=\alpha_1+\alpha_2`}</M>，且 <M>{String.raw`\alpha_1,\alpha_2`}</M>{' '}
                不成比例，它们线性无关，所以 <M>{String.raw`\alpha_1,\alpha_2`}</M> 是 <M>W</M> 的一组基，
                <M>{String.raw`\dim W=2`}</M>。
              </p>
              <p>
                <M>W</M> 中任意向量可写成
              </p>
              <Eq>{String.raw`a\alpha_1+b\alpha_2=a(1,1,0)^{T}+b(0,1,1)^{T}=(a,\ a+b,\ b)^{T}.`}</Eq>
              <p>
                令其等于 <M>{String.raw`\beta=(2,1,1)^{T}`}</M>，由第一、三分量得 <M>a=2,b=1</M>，但第二分量应为{' '}
                <M>{String.raw`a+b=3\ne1`}</M>，矛盾，所以 <M>{String.raw`\beta\notin W`}</M>。
              </p>
              <p>
                再看 <M>{String.raw`\gamma=(2,1,-1)^{T}`}</M>：取 <M>a=2,b=-1</M> 时，
                <M>{String.raw`(a,a+b,b)=(2,1,-1)=\gamma`}</M>，所以 <M>{String.raw`\gamma=2\alpha_1-\alpha_2`}</M>，
                坐标为 <M>{String.raw`(2,-1)^{T}`}</M>。
              </p>
              <p>
                <strong>评分要点：</strong>说明 <M>{String.raw`\alpha_3=\alpha_1+\alpha_2`}</M> 并验证 <M>{String.raw`\alpha_1,\alpha_2`}</M>{' '}
                无关（3 分）；判断 <M>{String.raw`\beta\notin W`}</M> 并给出理由（2 分）；正确求出 <M>{String.raw`\gamma`}</M> 的坐标（3 分）。
              </p>
            </>
          ),
          pitfall: (
            <>
              判断向量是否属于生成子空间，要解坐标方程或看增广矩阵的秩，不能只看分量个数；本题 <M>{String.raw`\beta`}</M> 前两个分量能凑出
              <M>a=2,b=1</M>，但第三个分量不满足，必须三个分量都检验。
            </>
          ),
        },
        {
          id: 'ch3-exam-k4',
          type: 'calc',
          points: 8,
          topic: '施密特正交化',
          difficulty: '提高',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,1,0)^{T},\ \alpha_2=(1,0,1)^{T},\ \alpha_3=(1,1,1)^{T}`}</M>。取{' '}
                <M>{String.raw`\beta_1=\alpha_1`}</M>，按施密特正交化公式
              </p>
              <Eq>{String.raw`\beta_2=\alpha_2-\frac{\alpha_2\cdot\beta_1}{\beta_1\cdot\beta_1}\beta_1,\qquad
              \beta_3=\alpha_3-\frac{\alpha_3\cdot\beta_1}{\beta_1\cdot\beta_1}\beta_1-\frac{\alpha_3\cdot\beta_2}{\beta_2\cdot\beta_2}\beta_2`}</Eq>
              <p>
                求 <M>{String.raw`\beta_2`}</M> 与 <M>{String.raw`\beta_3`}</M>（不单位化）。
              </p>
            </>
          ),
          fields: [
            {
              id: 'beta2',
              kind: 'multiNumeric',
              points: 4,
              label: 'β₂ 的三个分量',
              blanks: [
                { answer: 1 / 2, prefix: <span>第一分量</span>, placeholder: '可填分数' },
                { answer: -1 / 2, prefix: <span>第二分量</span>, placeholder: '可填分数' },
                { answer: 1, prefix: <span>第三分量</span>, placeholder: '填数值' },
              ],
            },
            {
              id: 'beta3',
              kind: 'multiNumeric',
              points: 4,
              label: 'β₃ 的三个分量',
              blanks: [
                { answer: -1 / 3, prefix: <span>第一分量</span>, placeholder: '可填分数' },
                { answer: 1 / 3, prefix: <span>第二分量</span>, placeholder: '可填分数' },
                { answer: 1 / 3, prefix: <span>第三分量</span>, placeholder: '可填分数' },
              ],
            },
          ],
          answer: (
            <>
              <p>
                <M>{String.raw`\beta_2=\left(\dfrac12,-\dfrac12,1\right)^{T}`}</M>，
              </p>
              <p>
                <M>{String.raw`\beta_3=\left(-\dfrac13,\dfrac13,\dfrac13\right)^{T}`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                <M>{String.raw`\beta_1=\alpha_1=(1,1,0)^{T}`}</M>，<M>{String.raw`\beta_1\cdot\beta_1=2`}</M>。
                算 <M>{String.raw`\alpha_2\cdot\beta_1=1`}</M>，所以
              </p>
              <Eq>{String.raw`\beta_2=\alpha_2-\frac12\alpha_1
              =(1,0,1)^{T}-\frac12(1,1,0)^{T}=\left(\frac12,-\frac12,1\right)^{T}.`}</Eq>
              <p>
                再算 <M>{String.raw`\alpha_3\cdot\beta_1=1+1+0=2`}</M>，<M>{String.raw`\alpha_3\cdot\beta_2=\frac12-\frac12+1=1`}</M>，
                <M>{String.raw`\beta_2\cdot\beta_2=\frac14+\frac14+1=\frac32`}</M>。于是
              </p>
              <Eq>{String.raw`\beta_3=\alpha_3-\frac{2}{2}\beta_1-\frac{1}{3/2}\beta_2
              =(1,1,1)^{T}-(1,1,0)^{T}-\frac23\left(\frac12,-\frac12,1\right)^{T}
              =\left(-\frac13,\frac13,\frac13\right)^{T}.`}</Eq>
              <p>
                回验：<M>{String.raw`\beta_2\cdot\beta_1=0`}</M>，<M>{String.raw`\beta_3\cdot\beta_1=0`}</M>，
                <M>{String.raw`\beta_3\cdot\beta_2=-\frac16-\frac16+\frac13=0`}</M>，三者两两正交。
              </p>
              <p>
                <strong>评分要点：</strong>正确算出 <M>{String.raw`\beta_2`}</M>（3 分）；正确算出 <M>{String.raw`\beta_3`}</M>（4 分）；
                用点积验证正交或说明公式使用正确（1 分）。
              </p>
            </>
          ),
          pitfall: (
            <>
              <M>{String.raw`\beta_3`}</M> 要分别减去在 <M>{String.raw`\beta_1`}</M> 与 <M>{String.raw`\beta_2`}</M>{' '}
              上的投影，不能再用 <M>{String.raw`\alpha_1,\alpha_2`}</M>；<M>{String.raw`\beta_2\cdot\beta_2`}</M> 是{' '}
              <M>{String.raw`\dfrac32`}</M>，不是 1。最后一定用两两正交回验。
            </>
          ),
        },
      ],
    },
    {
      id: 'comp',
      label: '四',
      title: '综合题',
      instructions: (
        <p>
          共 2 小题，每小题 10 分，共 20 分。每小题含最终结果自动判分（5 分）与步骤分自评（5 分）；请先写出完整推导，提交后再对照评分要点自评。
        </p>
      ),
      questions: [
        {
          id: 'ch3-exam-z1',
          type: 'comprehensive',
          points: 10,
          selfPoints: 5,
          topic: '含参数的线性相关性与证明',
          difficulty: '综合',
          prompt: (
            <>
              <p>
                设 <M>{String.raw`\alpha_1=(1,1,a)^{T},\ \alpha_2=(1,a,1)^{T},\ \alpha_3=(a,1,1)^{T}`}</M>，其中{' '}
                <M>a</M> 为实数。
              </p>
              <p>（1）讨论 <M>a</M> 取何值时 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性相关；何时线性无关；并证明你的结论。</p>
              <p>
                （2）当 <M>a=1</M> 时，求该向量组的秩；当 <M>a=-2</M> 时，求该向量组的秩，并写出一个满足{' '}
                <M>{String.raw`k_3=1`}</M> 的非零线性关系 <M>{String.raw`k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0`}</M>。
              </p>
            </>
          ),
          fields: [
            {
              id: 'rank-a1',
              kind: 'numeric',
              points: 1,
              answer: 1,
              label: '（2）a=1 时秩',
            },
            {
              id: 'rank-am2',
              kind: 'numeric',
              points: 1,
              answer: 2,
              label: '（2）a=-2 时秩',
            },
            {
              id: 'relation',
              kind: 'matrix',
              points: 3,
              rows: 3,
              cols: 1,
              answer: [[1], [1], [1]],
              label: '（2）a=-2 时 (k₁,k₂,k₃)ᵀ（k₃=1）',
            },
          ],
          answer: (
            <>
              <p>
                （1）当 <M>a=1</M> 或 <M>a=-2</M> 时线性相关；当 <M>a\ne1</M> 且 <M>a\ne-2</M> 时线性无关。
              </p>
              <p>
                （2）<M>a=1</M> 时秩为 <M>1</M>；<M>a=-2</M> 时秩为 <M>2</M>，且{' '}
                <M>{String.raw`\alpha_1+\alpha_2+\alpha_3=0`}</M>，即 <M>{String.raw`(k_1,k_2,k_3)=(1,1,1)`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                <strong>（1）</strong>以三个向量为列作矩阵，其行列式为
              </p>
              <Eq>{String.raw`\begin{vmatrix}1&1&a\\1&a&1\\a&1&1\end{vmatrix}
              =1\cdot(a\cdot1-1\cdot1)-1\cdot(1\cdot1-a\cdot1)+a\cdot(1\cdot1-a\cdot a)
              =-(a-1)^2(a+2).`}</Eq>
              <p>
                所以行列式为 0 当且仅当 <M>a=1</M> 或 <M>a=-2</M>。当 <M>a\ne1,-2</M> 时行列式非零，三个向量线性无关；
                当 <M>a=1</M> 或 <M>a=-2</M> 时行列式为 0，三个向量线性相关。
              </p>
              <p>
                <strong>（2）</strong>当 <M>a=1</M> 时，<M>{String.raw`\alpha_1=\alpha_2=\alpha_3=(1,1,1)^{T}`}</M>，
                向量组只由一个非零方向生成，秩为 1。
              </p>
              <p>
                当 <M>a=-2</M> 时，
              </p>
              <Eq>{String.raw`\alpha_1=(1,1,-2)^{T},\quad \alpha_2=(1,-2,1)^{T},\quad \alpha_3=(-2,1,1)^{T}.`}</Eq>
              <p>
                直接相加得 <M>{String.raw`\alpha_1+\alpha_2+\alpha_3=0`}</M>，结合行列式为 0 可知秩小于 3；
                又 <M>{String.raw`\alpha_1,\alpha_2`}</M> 不成比例，所以它们线性无关，秩至少为 2。因此秩为 2。
                按 <M>{String.raw`k_3=1`}</M> 写出的非零关系为{' '}
              </p>
              <Eq>{String.raw`\alpha_1+\alpha_2+\alpha_3=0\quad\Longrightarrow\quad (k_1,k_2,k_3)=(1,1,1).`}</Eq>
              <p>
                <strong>评分要点：</strong>正确计算行列式 <M>{String.raw`-(a-1)^2(a+2)`}</M> 并给出完整分类（2 分）；
                <M>a=1</M> 时说明秩为 1（1 分）；<M>a=-2</M> 时说明秩为 2 并验证 <M>{String.raw`\alpha_1,\alpha_2`}</M> 无关（1 分）；
                写出 <M>k_3=1</M> 的关系 <M>{String.raw`(1,1,1)`}</M>（1 分）。
              </p>
            </>
          ),
          rubric: [
            '正确计算系数行列式 -(a-1)²(a+2)，并得出 a=1 或 a=-2 时相关、其余无关（2 分）',
            'a=1 时三向量相同，得出秩为 1（1 分）',
            'a=-2 时由 α₁+α₂+α₃=0 及 α₁、α₂ 不成比例，得出秩为 2（1 分）',
            '写出 k₃=1 的非零关系 α₁+α₂+α₃=0，即 (k₁,k₂,k₃)=(1,1,1)（1 分）',
          ],
          pitfall: (
            <>
              行列式有重根 <M>a=1</M>，此时秩为 1 而不是 2；<M>a=-2</M> 时虽然三向量之和为零，但秩也不是 1。关系式整体乘非零数仍成立，
              本题已规定 <M>k_3=1</M>，要按这个归一化填写。
            </>
          ),
        },
        {
          id: 'ch3-exam-z2',
          type: 'comprehensive',
          points: 10,
          selfPoints: 5,
          topic: '向量组等价 · 基坐标',
          difficulty: '综合',
          prompt: (
            <>
              <p>
                设向量组 <M>{String.raw`\mathrm{I}:\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，令
              </p>
              <Eq>{String.raw`\beta_1=\alpha_1+\alpha_2,\qquad \beta_2=\alpha_2+\alpha_3,\qquad \beta_3=\alpha_3+\alpha_1.`}</Eq>
              <p>（1）证明向量组 I 与向量组 <M>{String.raw`\mathrm{II}:\beta_1,\beta_2,\beta_3`}</M> 等价；</p>
              <p>（2）判断 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 是否线性无关（线性无关填 1，线性相关填 0），并证明你的结论；</p>
              <p>
                （3）取 <M>{String.raw`\alpha_1=(1,0,0)^{T},\ \alpha_2=(0,1,0)^{T},\ \alpha_3=(0,0,1)^{T}`}</M>，
                <M>{String.raw`x=(4,3,5)^{T}`}</M>，求 <M>x</M> 在基 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 下的坐标。
              </p>
            </>
          ),
          fields: [
            {
              id: 'indep',
              kind: 'numeric',
              points: 2,
              answer: 1,
              label: '（2）β 组是否线性无关（1/0）',
            },
            {
              id: 'x-coord',
              kind: 'multiNumeric',
              points: 3,
              label: '（3）x 在 β 基下的坐标',
              blanks: [
                { answer: 1, prefix: <M>{String.raw`\beta_1`}</M>, placeholder: '填系数' },
                { answer: 2, prefix: <M>{String.raw`\beta_2`}</M>, placeholder: '填系数' },
                { answer: 3, prefix: <M>{String.raw`\beta_3`}</M>, placeholder: '填系数' },
              ],
            },
          ],
          answer: (
            <>
              <p>
                （1）两组等价（证明见关键步骤）；
              </p>
              <p>
                （2）<M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 线性无关，填 <M>1</M>；
              </p>
              <p>
                （3）坐标为 <M>{String.raw`(1,2,3)^{T}`}</M>。
              </p>
            </>
          ),
          steps: (
            <>
              <p>
                <strong>（1）等价性。</strong>由定义，<M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 都是{' '}
                <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 的线性组合，所以向量组 II 可由向量组 I 线性表示。反过来，
              </p>
              <Eq>{String.raw`\alpha_1=\frac{\beta_1+\beta_3-\beta_2}{2},\qquad
              \alpha_2=\frac{\beta_1+\beta_2-\beta_3}{2},\qquad
              \alpha_3=\frac{\beta_2+\beta_3-\beta_1}{2}.`}</Eq>
              <p>
                所以向量组 I 也可由向量组 II 表示。两组可以相互表示，故等价。
              </p>
              <p>
                <strong>（2）线性无关。</strong>设 <M>{String.raw`k_1\beta_1+k_2\beta_2+k_3\beta_3=0`}</M>。代入并整理：
              </p>
              <Eq>{String.raw`(k_1+k_3)\alpha_1+(k_1+k_2)\alpha_2+(k_2+k_3)\alpha_3=0.`}</Eq>
              <p>
                由 <M>{String.raw`\alpha_1,\alpha_2,\alpha_3`}</M> 线性无关，得
              </p>
              <Eq>{String.raw`k_1+k_3=0,\qquad k_1+k_2=0,\qquad k_2+k_3=0.`}</Eq>
              <p>
                由前两式得 <M>{String.raw`k_3=-k_1,\ k_2=-k_1`}</M>，代入第三式得 <M>{String.raw`-2k_1=0`}</M>，所以{' '}
                <M>{String.raw`k_1=k_2=k_3=0`}</M>，因此 <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M> 线性无关。
              </p>
              <p>
                <strong>（3）坐标。</strong>取标准基时，
              </p>
              <Eq>{String.raw`\beta_1=(1,1,0)^{T},\quad \beta_2=(0,1,1)^{T},\quad \beta_3=(1,0,1)^{T}.`}</Eq>
              <p>
                设 <M>{String.raw`x=c_1\beta_1+c_2\beta_2+c_3\beta_3`}</M>。由
              </p>
              <Eq>{String.raw`(4,3,5)^{T}=c_1(1,1,0)^{T}+c_2(0,1,1)^{T}+c_3(1,0,1)^{T}
              =(c_1+c_3,\ c_1+c_2,\ c_2+c_3)^{T},`}</Eq>
              <p>
                解得 <M>{String.raw`c_1=1,\ c_2=2,\ c_3=3`}</M>。验证：<M>{String.raw`\beta_1+2\beta_2+3\beta_3
                =(1,1,0)^{T}+(0,2,2)^{T}+(3,0,3)^{T}=(4,3,5)^{T}`}</M>。
              </p>
              <p>
                <strong>评分要点：</strong>（1）写出 <M>{String.raw`\alpha`}</M> 由 <M>{String.raw`\beta`}</M> 表示的公式，
                并说明另一方向显然（2 分）；（2）用定义或系数矩阵证明 <M>{String.raw`\beta`}</M> 组线性无关（2 分）；
                （3）正确列出坐标方程并求出 <M>{String.raw`(1,2,3)`}</M>（1 分）。
              </p>
            </>
          ),
          rubric: [
            '证明 β 组可由 α 组表示，并写出 α 组由 β 组表示的公式（2 分）',
            '用定义或系数矩阵证明 β₁、β₂、β₃ 线性无关（2 分）',
            '正确求出 x 在 β 基下的坐标 (1,2,3)，并回代验证（1 分）',
          ],
          pitfall: (
            <>
              等价需要双向表示；只写 <M>{String.raw`\beta`}</M> 是 <M>{String.raw`\alpha`}</M> 的组合不够。第（3）问的基是{' '}
              <M>{String.raw`\beta_1,\beta_2,\beta_3`}</M>，不是标准基；求出坐标后要用原式回代检查。
            </>
          ),
        },
      ],
    },
  ],
};
