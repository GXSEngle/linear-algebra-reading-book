import { ArrowDown, ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KnowledgeMap3 } from '@/components/figures/ch3-knowledge-map';
import { VectorSpaceHeroFigure } from '@/components/figures/ch3-hero';
import { M } from '@/components/ui/Tex';

export function ChapterOpener() {
  return (
    <header className="chapter-opener" id="opener" data-reading-section>
      <div className="opener-topline">
        <span className="opener-chapter-no">第三章</span>
        <span className="opener-rule" aria-hidden="true" />
        <span className="opener-en">Chapter 03 · Vector Spaces</span>
      </div>

      <div className="opener-hero">
        <div className="opener-hero-text">
          <h1 className="opener-title opener-title--long">向量空间</h1>
          <p className="opener-subtitle">一组向量，怎样撑起一个空间？</p>
          <p className="opener-epigraph">向量是箭头，也是坐标；空间不是地点，而是“所有可能的组合”。</p>
          <div className="opener-meta">
            <span>
              <Clock3 size={14} aria-hidden="true" /> 建议 4–4.5 小时（含实验、训练与测试）
            </span>
            <span>5 节正文</span>
            <span>6 个交互实验</span>
            <span>五层训练 + 100 分综合测试</span>
          </div>
        </div>
        <VectorSpaceHeroFigure />
      </div>

      <div className="opener-lead">
        <p className="lead">
          前两章里，我们学会了算矩阵、求逆、用秩判断“有多少独立信息”。可还有一个问题一直没被正面回答：
          <strong>一组向量究竟能“生成”什么？</strong> 两个箭头能铺满整个平面吗？三个箭头什么时候只是“多了一个”？
          如果换一组基，同一个向量的坐标为什么会变？
        </p>
        <p>
          这一章把“向量”从箭头推广到 <M>{String.raw`n`}</M> 维数组，再把“组合”变成一门精确的语言：线性表示、线性相关、极大无关组、秩、基、维数、坐标。
          它们不是一串新名词，而是同一个问题的不同侧面——<strong>这组向量里有多少“真正独立的方向”？它们能张成多大的空间？</strong>
        </p>
        <p>
          第二章里由子式定义的秩，会在这里获得更直观的解释：矩阵的行秩等于列秩；向量组的秩就是极大无关组中向量的个数；而基与维数则把“空间”变成可以计算的对象。
          第四章的线性方程组、第五章的特征值与二次型，都会反复回到这一章的语言。可以说，第三章是从“算矩阵”走向“看结构”的转折点。
        </p>
      </div>

      <div className="opener-body">
        <h3>为什么现在学向量空间？</h3>
        <p>
          回到图 3.0：<M>{String.raw`\boldsymbol{v}_1=(2,1)^{\mathrm T}`}</M> 与 <M>{String.raw`\boldsymbol{v}_2=(1,2)^{\mathrm T}`}</M> 不共线。
          用它们能组合出任何方向：<M>{String.raw`(4,5)^{\mathrm T}=1\boldsymbol{v}_1+2\boldsymbol{v}_2`}</M>，所以 <M>(4,5)</M> 在这组基下的坐标是 <M>(1,2)</M>；
          而 <M>{String.raw`(2,0)^{\mathrm T}`}</M> 也能由它们组合出来，只是坐标换成了另一个数对。反过来，如果两个向量共线，无论怎样调整系数，组合永远落在同一条直线上——
          <strong>“能否撑起空间”完全由向量之间的线性关系决定。</strong>
        </p>
        <p>
          再看第二章的秩：一个 <M>{String.raw`3\times4`}</M> 矩阵的秩为 2，说明它的 4 个列向量里只有 2 个是“独立”的，另外 2 个是前两个的组合。
          把这句话说准确，就是本章的“极大无关组”和“向量组的秩”；而“行秩 = 列秩”则解释了为什么第二章可以用行变换同时研究行与列。
          学完这一章，你看到的秩将不再只是一个数，而是一组向量“独立方向”的个数。
        </p>
        <p>
          本章按真实目录展开：§3.1 先把向量与线性运算推广到 <M>{String.raw`n`}</M> 维；§3.2 用四个小节依次讲线性表示与等价、线性相关与无关、相关性的确定、正交向量组；
          §3.3 定义极大无关组与向量组的秩，并证明“行秩 = 列秩”；§3.4 讲向量空间的基、维数与坐标；§3.5 用综合例题把方法串起来。
        </p>

        <div className="opener-callout">
          <span className="opener-callout-label">考试视角 · 这一章怎么考</span>
          <p>
            第三章的题目通常有三种面貌。第一种是<strong>判定型</strong>：给一组具体的 2 维、3 维或 4 维向量，判断线性相关/无关、能否线性表示、是否等价；
            第二种是<strong>计算型</strong>：求向量组的秩、极大无关组、表示系数，或求基、维数与坐标；第三种是<strong>论证型</strong>：含参数讨论、证明等价或秩的不等式、用正交化构造正交基。
            它们共同的得分点是“先把向量按列排成矩阵，再判断秩”，以及“写清依据与结论”。这一章还会训练你参考期中试卷的命题风格：先看结构、再动笔、步骤完整，但不照搬原题。
          </p>
        </div>

        <h3>本章学习目标</h3>
        <div className="objectives-grid">
          <div className="objective-col">
            <div className="objective-kicker">必须理解</div>
            <ul>
              <li>为什么 <M>{String.raw`n`}</M> 维向量可以像箭头一样相加、数乘，并满足同样的运算律；</li>
              <li>线性表示、向量组等价、线性相关/无关之间怎样互相翻译；</li>
              <li>为什么“向量个数 &gt; 维数”一定相关，为什么行列式只适用于 <M>n</M> 个 <M>n</M> 维向量；</li>
              <li>为什么极大无关组能代表整个向量组，且所含向量个数唯一；</li>
              <li>为什么行秩 = 列秩 = 矩阵的秩；</li>
              <li>为什么基、维数与坐标能够“描述”一个空间，坐标为什么唯一；</li>
              <li>为什么非零正交向量组必线性无关，施密特正交化在做什么。</li>
            </ul>
          </div>
          <div className="objective-col">
            <div className="objective-kicker">必须会算</div>
            <ul>
              <li>向量的加法、数乘、内积、长度、夹角与正交判断；</li>
              <li>用定义判断 2/3 维向量组的相关性，并写出非零线性关系；</li>
              <li>把向量组按列排成矩阵，用初等行变换求秩、极大无关组与表示系数；</li>
              <li>含参数向量组的相关性/秩的分类讨论；</li>
              <li>求由向量组生成的子空间的基、维数，并在标准基/非标准基/正交基下求坐标；</li>
              <li>用施密特方法把一组向量化为正交组，再单位化。</li>
            </ul>
          </div>
          <div className="objective-col">
            <div className="objective-kicker">考试落点</div>
            <ul>
              <li>相关/无关判定与含参数讨论；</li>
              <li>线性表示与向量组等价的证明；</li>
              <li>求秩、极大无关组，并把其余向量用极大无关组表示；</li>
              <li>矩阵行秩、列秩与矩阵秩的综合；</li>
              <li>基、维数与坐标（含换基后坐标的变化）；</li>
              <li>正交化、正交基坐标与正交组无关的证明。</li>
            </ul>
          </div>
        </div>
        <aside className="objective-defer">
          <span className="objective-defer-label">可以放一放</span>
          <span>
            抽象线性空间的公理体系、基变换与过渡矩阵的完整公式、正交矩阵与 QR 分解、用向量组秩完整证明第四章的方程组解的结构——
            这些会在后续章节或课程中展开。第一遍先把“判断、求秩、找极大无关组、求基与坐标”练熟；像 <M>{String.raw`r(AB)\le\min\{r(A),r(B)\}`}</M> 这类不等式的向量解释，理解思路即可，第二遍再回头推证明。
          </span>
        </aside>

        <h3>本章知识结构</h3>
        <KnowledgeMap3 />

        <h3>一条建议的学习路线</h3>
        <div className="route-steps">
          <div className="route-step">
            <span className="route-step-no">01</span>
            <div>
              <strong>先用 2D、3D 图“看见”，再用矩阵“算准”。</strong>
              <p>
                线性相关、张成、基与坐标在二维、三维里都有清楚的几何意义。先看实验里的箭头与网格，允许自己猜结论；
                然后回到“列矩阵 + 秩”的算法，验证猜得对不对。
              </p>
            </div>
          </div>
          <div className="route-step">
            <span className="route-step-no">02</span>
            <div>
              <strong>始终问三个问题：几个向量？几维？秩是多少？</strong>
              <p>
                拿到一组向量，先看个数 <M>m</M> 与维数 <M>n</M>：<M>{String.raw`m>n`}</M> 必相关；<M>m=n</M> 可算行列式；
                其余情形按列排矩阵求秩。把“个数、维数、秩”三者的关系写清楚，一半的题就已经解决。
              </p>
            </div>
          </div>
          <div className="route-step">
            <span className="route-step-no">03</span>
            <div>
              <strong>把“极大无关组”当作“基”的练习版。</strong>
              <p>
                极大无关组是“向量组的基”，基是“空间的极大无关组”。求极大无关组的每一步——按列排矩阵、化行最简形、读主元列、写表示系数——
                都会在求基、求维数与求坐标时原样出现。先把这一步练到不用想。
              </p>
            </div>
          </div>
        </div>

        <h3>页面上的几种标记</h3>
        <div className="legend-grid">
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--definition">定义 / 定理</span>
            <span>正式表述与适用条件；先看例子，再回读条件。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--example">例题</span>
            <span>按“题目—思路—解—关键—易错—方法”展开，重点看“为什么这样排矩阵”。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--exam">考试视角</span>
            <span>这类知识在试卷上怎样出现、步骤分在哪里。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--lab">实验</span>
            <span>可编辑向量、拖动系数、逐步做行变换或正交化；先动手，再总结。</span>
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
            <p className="opener-cta-title">从“为什么箭头不够用了”开始。</p>
            <p className="opener-cta-desc">
              如果暂时不想按顺序读，可以先翻到{' '}
              <Link to="/chapter/3/exam">第三章综合测试</Link> 看一眼题型，或到 <Link to="/guide">学习指南</Link> 看一个月的安排。
            </p>
          </div>
          <a href="#sec-3-1" className="btn btn--primary btn--large">
            进入 §3.1
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="opener-scope-note">
          <span className="opener-scope-label">先说明依据与范围</span>
          <p>
            <strong>教材依据：</strong>本地项目中没有教材 PDF、扫描件或原文；本章目录依据科学出版社公开书目信息与馆藏书目核对：
            第三章「向量空间」第 77—104 页，第一节 n 维向量空间（p.77）、第二节 向量组的线性相关性（p.79，含线性表示与向量组等价、线性相关与线性无关、线性相关性的确定、正交向量组）、第三节 向量组的秩（p.88，含极大无关组与秩、矩阵的行秩与列秩）、第四节 向量空间的基、维数与坐标（p.94）、第五节 内容概要与典型例题分析（p.97）、习题三（p.101）。
            我们<strong>没有读到原书正文、原例题或原页码排版</strong>，因此不引用、不编造原书定理编号、原文或例题；正文、例题、图示、实验与习题均为原创，只对齐上述目录与标准数学内容。
          </p>
          <p>
            <strong>覆盖说明：</strong>用户检查清单中的“向量的线性表示”“向量组的等价关系”落在 §3.2.1；“向量组的秩与矩阵的行秩、列秩”落在 §3.3.1–§3.3.2；
            “向量空间的基、维数与坐标”为 §3.4；真实目录中的 §3.2.4「正交向量组」一并完整编写。第四章的一般线性方程组通解、第五章的特征值/二次型不在本章范围。
            第一至三章已经完整编写；第四、五章目前只保留真实目录框架与衔接说明，尚未编写正文。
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
