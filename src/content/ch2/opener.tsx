import { ArrowDown, ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KnowledgeMap2 } from '@/components/figures/KnowledgeMap2';
import { MatrixHeroFigure } from '@/components/figures/MatrixHeroFigure';
import { M } from '@/components/ui/Tex';

export function ChapterOpener() {
  return (
    <header className="chapter-opener" id="opener" data-reading-section>
      <div className="opener-topline">
        <span className="opener-chapter-no">第二章</span>
        <span className="opener-rule" aria-hidden="true" />
        <span className="opener-en">Chapter 02 · Matrices</span>
      </div>

      <div className="opener-hero">
        <div className="opener-hero-text">
          <h1 className="opener-title">矩阵</h1>
          <p className="opener-subtitle">一张数表，如何记录一次变换的全部动作？</p>
          <p className="opener-epigraph">行列式是一个数；矩阵是一张“变换的说明书”。</p>
          <div className="opener-meta">
            <span>
              <Clock3 size={14} aria-hidden="true" /> 建议 3.5–4 小时（含实验、训练与测试）
            </span>
            <span>6 节正文</span>
            <span>9 个交互实验</span>
            <span>五层训练 + 100 分综合测试</span>
          </div>
        </div>
        <MatrixHeroFigure />
      </div>

      <div className="opener-lead">
        <p className="lead">
          第一章里，我们把一次伸缩、剪切、翻面压缩成一个数——行列式。可只记录“面积变成几倍”还不够：
          我们还想知道<strong>每个点被送到了哪里</strong>、<strong>先做哪个变换再做哪个</strong>、<strong>怎样把变换倒回去</strong>。
          要回答这些问题，一个数不够，需要一张表。这张表就是矩阵。
        </p>
        <p>
          矩阵不是“把数字排成方阵”的文字游戏。它的每一列记录一个基向量被送到哪里；矩阵乘法记录“两个变换的复合”；
          逆矩阵记录“反向操作”；转置、初等变换与秩则从不同角度测量同一张表的“结构”。当你把矩阵看成
          <strong>“操作 + 数据”的双重对象</strong>，许多公式就不再是死记：它们只是同一件事的两种写法。
        </p>
        <p>
          这一章也是期中考试的重心。你提供的试卷里，伴随矩阵、矩阵方程、矩阵幂、可逆条件与秩占据了大部分主观题；
          这些内容在第一章只做了必要铺垫，现在要把它们逐一讲清楚、算熟练，并且能按考试要求写出步骤。
        </p>
      </div>

      <div className="opener-body">
        <h3>为什么先学矩阵？</h3>
        <p>
          回到第一章开头的那张方格纸：把整张纸沿两个方向拉一拉、压一压，单位正方形变成平行四边形。
          如果只看面积变化，一个行列式就够了；但如果要<strong>追踪每个点</strong>——原来在 <M>{String.raw`(x,y)`}</M> 的点，现在去了哪里？
          我们需要记录“横向被拉成什么向量、纵向被拉成什么向量”。把这两个向量并排写成一个数表，就是矩阵。
        </p>
        <p>
          于是，“矩阵乘向量”<M>{String.raw`A\boldsymbol{x}`}</M> 有了几何解释：把向量 <M>{String.raw`\boldsymbol{x}`}</M> 按 <M>A</M> 的两列重新组合。
          图 2.0 中，<M>{String.raw`A=\begin{pmatrix}2&1\\1&2\end{pmatrix}`}</M> 的两列分别是 <M>{String.raw`\boldsymbol{e}_1`}</M> 与{' '}
          <M>{String.raw`\boldsymbol{e}_2`}</M> 的像；<M>{String.raw`A(1,2)^{\mathrm T}`}</M> 就是“1 倍第一列 + 2 倍第二列”。而行列式 3，仍然告诉我们这个变换把面积放大了 3 倍。
          第一章与第二章，从此接上了。
        </p>
        <p>
          接下来，本章沿着一条自然的路线展开：先认识矩阵与它的“类型”（§2.1）；再学会加法、数乘、乘法、转置这些运算（§2.2）；
          然后问“怎样撤销一个变换”，得到逆矩阵与伴随矩阵（§2.3）；接着把大矩阵拆成小块，学习分块矩阵（§2.4）；
          最后，用初等变换把矩阵化为阶梯形，研究“矩阵有多少独立信息”的秩，并补上矩阵可逆与行列式的完整判定（§2.5）；
          在 §2.6 用综合例题把这些线索编成一张方法地图。
        </p>

        <div className="opener-callout">
          <span className="opener-callout-label">考试视角 · 先知道要往哪里用力</span>
          <p>
            从你提供的湘潭大学计算机学院期中试卷来看，第二章的考查有几个明显习惯：<strong>可逆条件的判定</strong>、
            <strong>伴随矩阵与行列式的综合运算</strong>、<strong>矩阵方程中的移项与提公因子</strong>、<strong>秩一矩阵/分块矩阵的幂</strong>、
            <strong>用初等行变换求秩</strong>，以及<strong>把矩阵性质与行列式性质混合出题</strong>。
            这些会在正文的“考试视角”与 §2.6 综合例题里逐一标出，并在五层训练与 100 分综合测试中反复出现。
            我们只参考命题风格，不照搬原题；测试中的矩阵与数字均为原创。
          </p>
        </div>

        <h3>本章学习目标</h3>
        <div className="objectives-grid">
          <div className="objective-col">
            <div className="objective-kicker">必须理解</div>
            <ul>
              <li>矩阵为什么既是“数表”，又是“变换的说明书”；</li>
              <li>矩阵乘法为什么是“行乘列”，为什么要求左列 = 右行；</li>
              <li>为什么 <M>AB\ne BA</M>、为什么矩阵有零因子、没有消去律；</li>
              <li>逆矩阵为什么是“反向操作”；为什么 <M>{String.raw`|A|\ne0`}</M> 才可逆；</li>
              <li>伴随矩阵为什么要把代数余子式<strong>转置</strong>；</li>
              <li>秩为什么是“最高阶非零子式”，又为什么等于阶梯形的非零行数。</li>
            </ul>
          </div>
          <div className="objective-col">
            <div className="objective-kicker">必须会算</div>
            <ul>
              <li>熟练计算矩阵加法、数乘、乘法、转置与幂；</li>
              <li>用二阶公式、伴随矩阵、<M>{String.raw`[A\mid E]`}</M> 行变换求逆；</li>
              <li>计算 3 阶伴随矩阵，并用 <M>{String.raw`AA^*=|A|E`}</M> 验证；</li>
              <li>解 <M>AX=B</M>、<M>XA=B</M>、<M>AX+B=C</M> 及配项型矩阵方程；</li>
              <li>用初等行变换化阶梯形求秩、用 <M>{String.raw`[A\mid E]`}</M> 求逆；</li>
              <li>用分块对角/分块三角简化高阶矩阵的幂、逆与行列式。</li>
            </ul>
          </div>
          <div className="objective-col">
            <div className="objective-kicker">考试落点</div>
            <ul>
              <li>可逆的等价条件与含参数可逆；</li>
              <li><M>{String.raw`|A^*|`}</M>、<M>{String.raw`|A^{-1}|`}</M>、<M>{String.raw`||A|A^*|`}</M>、<M>{String.raw`|AB|`}</M> 综合；</li>
              <li>矩阵方程：移项 → 提公因子 → 左/右乘逆矩阵；</li>
              <li>矩阵乘法与转置的运算律、<M>{String.raw`(AB)^{T}=B^{T}A^{T}`}</M>、<M>{String.raw`(AB)^{-1}=B^{-1}A^{-1}`}</M>；</li>
              <li>初等行变换求秩、含参数秩的分类讨论；</li>
              <li>抽象矩阵证明：配项、因式分解、两边乘 <M>A</M> 或 <M>{String.raw`A^{T}`}</M>。</li>
            </ul>
          </div>
        </div>
        <aside className="objective-defer">
          <span className="objective-defer-label">可以放一放</span>
          <span>
            <M>{String.raw`|AB|=|A||B|`}</M> 的一般证明要用到 §2.5.3 的初等矩阵，放在后面补；秩的不等式（如 <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M>）
            的严格证明会在第三章用向量组给出。第一遍先把“条件、顺序、计算步骤”练熟，第二遍再回头读证明，会顺很多。
            分块矩阵复杂的块三角求逆也不必死背，记住“按块乘回验证”即可。
          </span>
        </aside>

        <h3>本章知识结构</h3>
        <KnowledgeMap2 />

        <h3>一条建议的学习路线</h3>
        <div className="route-steps">
          <div className="route-step">
            <span className="route-step-no">01</span>
            <div>
              <strong>先回答“为什么”，再记“怎么写”。</strong>
              <p>
                为什么矩阵乘法不是对应元素相乘？为什么逆矩阵要求两边都等于 <M>E</M>？为什么伴随矩阵要转置？
                每节开头的问题都先自己想一想，再看定义与例子。
              </p>
            </div>
          </div>
          <div className="route-step">
            <span className="route-step-no">02</span>
            <div>
              <strong>把实验当作“草稿纸”的一部分。</strong>
              <p>
                矩阵类型、乘法、<M>AB</M> 与 <M>BA</M>、逆矩阵、伴随矩阵、分块、秩、初等变换求逆——9 个实验都可以改数字、看反馈。
                先在实验里认出“什么变了、什么没变”，再回到书上的公式。
              </p>
            </div>
          </div>
          <div className="route-step">
            <span className="route-step-no">03</span>
            <div>
              <strong>每节随堂检验独立完成，章末再限时模拟。</strong>
              <p>
                随堂检验 4–6 题检查“刚学完会不会”；五层训练 20 题检查“混在一起还认不认得出”；100 分综合测试（带计时）检查
                “闭卷能不能写完整”。错题按“概念 / 顺序 / 公式 / 计算 / 步骤”分类，而不是只抄答案。
              </p>
            </div>
          </div>
        </div>

        <h3>页面上的几种标记</h3>
        <div className="legend-grid">
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--definition">定义 / 定理</span>
            <span>正式表述与适用条件。先看例子，再回读条件。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--example">例题</span>
            <span>按“题目—思路—解—关键—易错—方法”展开，重点看顺序与条件。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--exam">考试视角</span>
            <span>这类知识在试卷上怎样出现、步骤分在哪里。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--lab">实验</span>
            <span>可编辑、可逐步查看的矩阵操作；先动手，再总结。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--quiz">随堂检验</span>
            <span>答案与解析默认隐藏；提交后再看关键步骤与易错提醒。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--takeaway">带走这一点</span>
            <span>每节结束时的最小复习清单；不是全部重点，而是最容易忘的。</span>
          </div>
        </div>

        <div className="opener-cta">
          <div>
            <span className="opener-cta-kicker">Ready when you are</span>
            <p className="opener-cta-title">从“矩阵到底是什么”开始。</p>
            <p className="opener-cta-desc">
              如果暂时不想按顺序读，可以先翻到{' '}
              <Link to="/chapter/2/exam">第二章综合测试</Link> 看一眼题型，或到 <Link to="/guide">学习指南</Link> 看一个月的安排。
            </p>
          </div>
          <a href="#sec-2-1" className="btn btn--primary btn--large">
            进入 §2.1
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="opener-scope-note">
          <span className="opener-scope-label">先说明范围</span>
          <p>
            本章严格按《线性代数（第二版）》第二章的实际节次编写：
            <strong>矩阵的概念、矩阵的运算（加法、数乘、矩阵乘法、转置）、逆矩阵、分块矩阵、矩阵的秩与矩阵的初等变换（秩、初等变换、初等矩阵）、内容概要与典型例题分析</strong>。
            原书没有单独的“伴随矩阵”一节：伴随矩阵与 <M>{String.raw`A^{-1}=A^*/|A|`}</M> 作为 §2.3 逆矩阵的核心专题讲授，这样不编造原书小节号。
            正文、例题、图示、实验与习题均为原创；为帮助你理解和应试而增加的“专题”“考试视角”“五层训练”“综合测试”不属于原书正文。
            第一至三章已经完整编写；第四、五章目前只搭建真实目录框架、核心问题与衔接说明，尚未编写正文——我们不会用空章节凑数。
          </p>
          <Link to="/contents" className="text-link">
            查看全书五章目录框架
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
