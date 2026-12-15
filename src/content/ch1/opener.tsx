import { ArrowDown, ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DetHeroFigure } from '@/components/figures/DetHeroFigure';
import { KnowledgeMap } from '@/components/figures/KnowledgeMap';
import { M } from '@/components/ui/Tex';

export function ChapterOpener() {
  return (
    <header className="chapter-opener" id="opener" data-reading-section>
      <div className="opener-topline">
        <span className="opener-chapter-no">第一章</span>
        <span className="opener-rule" aria-hidden="true" />
        <span className="opener-en">Chapter 01 · Determinants</span>
      </div>

      <div className="opener-hero">
        <div className="opener-hero-text">
          <h1 className="opener-title">行列式</h1>
          <p className="opener-subtitle">一个数，如何记录一次变换对空间的“拉伸”？</p>
          <p className="opener-epigraph">先看见面积的变化，再把它写成一个可以计算的数。</p>
          <div className="opener-meta">
            <span>
              <Clock3 size={14} aria-hidden="true" /> 建议 2.5–3 小时（含实验与测验）
            </span>
            <span>6 节正文</span>
            <span>8 个交互实验</span>
            <span>五层训练 + 期中风格专项卷</span>
          </div>
        </div>
        <DetHeroFigure />
      </div>

      <div className="opener-lead">
        <p className="lead">
          把一张画着单位正方形的方格纸平放在桌上，捏住原点，沿两个方向把整张纸拉一拉、压一压。
          正方形会变成什么？它的面积会变成原来的几倍？如果这张纸被“翻了个面”，面积还是那个倍数吗？
        </p>
        <p>
          行列式就是对这个问题的回答：<strong>一个数，既记录面积的伸缩倍数，也记录方向是否翻转。</strong>
          但行列式并不只是几何。它从解二元、三元一次方程组的过程中被发现；到了 <M>{String.raw`n`}</M>{' '}
          维空间，我们无法真的“看见”体积，却可以依靠排列、符号与性质，把同样的计算推广到任意阶。
          这条从直观到代数的路，就是本章要走的路。
        </p>
        <p>
          先学行列式还有一个更实际的理由：它是后面几乎所有内容的工具。矩阵是否可逆、向量组是否线性相关、
          方程组是否有唯一解、特征值是否为零……最后都会回到一个行列式是否为零。把这一章的定义、性质和计算练熟，
          后面每一章都会轻很多。
        </p>
      </div>

      <div className="opener-body">
        <h3>为什么先学行列式？</h3>
        <p>
          线性代数研究的最基本对象是“线性变换”：把空间里的每个点按同样规则拉伸、压缩、旋转、投影。
          这种变换可以用一张数表——矩阵——来记录。我们想要一个数，能够一眼看出这个变换对空间做了多大的“拉伸”，
          以及有没有把空间“压扁”或“翻面”。这个数就是行列式。
        </p>
        <p>
          因此，本章不是从一条抽象定义开始背公式。我们会先用面积和方程组的例子把问题问清楚；
          再引入排列与逆序数，给每一项确定符号；然后把二阶、三阶的算法推广到 <M>{String.raw`n`}</M>{' '}
          阶；接着研究行列式在行变换下如何变化，用它把复杂的计算化为简单的三角形；最后用展开定理与克拉默法则，
          把行列式变成解决方程组和参数问题的工具。
        </p>

        <div className="opener-callout">
          <span className="opener-callout-label">考试视角 · 先知道要往哪里用力</span>
          <p>
            从你提供的湘潭大学计算机学院期中试卷来看，第一章的考查并不停留在“背定义”：它把分数放在
            <strong>特殊排列的逆序数通式</strong>、<strong>利用性质灵活变形与拆分</strong>、
            <strong>三角与三对角行列式</strong>、<strong>余子式与代数余子式求和</strong>上。
            这些内容会在正文里用“考试视角”逐一标出，并在章末的五层训练与专项卷中反复出现。
            期中卷还包含伴随矩阵、矩阵方程、秩等内容——那属于第二章，本书不会把它们伪装成第一章内容；
            本章只把行列式这一块真正讲透，并在知识连接处提醒你它将在后面怎样被使用。
          </p>
        </div>

        <h3>本章学习目标</h3>
        <div className="objectives-grid">
          <div className="objective-col">
            <div className="objective-kicker">必须理解</div>
            <ul>
              <li>行列式为什么能刻画有向面积（以及高维体积）的伸缩；</li>
              <li>排列的奇偶性为什么决定行列式每一项的符号；</li>
              <li>行列式的性质为什么来自“对每一行分别线性”；</li>
              <li>展开定理与“异乘变零”各自在说什么、什么时候用。</li>
            </ul>
          </div>
          <div className="objective-col">
            <div className="objective-kicker">必须会算</div>
            <ul>
              <li>熟练计算二阶、三阶行列式，并能检查符号；</li>
              <li>用行（列）变换把行列式化为三角形；</li>
              <li>按行或按列展开，处理余子式与代数余子式；</li>
              <li>计算三角、反对角、三对角等特殊结构；</li>
              <li>用克拉默法则求唯一解，并判断含参数方程组何时有唯一解。</li>
            </ul>
          </div>
          <div className="objective-col">
            <div className="objective-kicker">考试落点</div>
            <ul>
              <li>特殊排列的逆序数通式与奇偶性判断；</li>
              <li>观察行列结构，选择最省力的性质变换；</li>
              <li>按行（列）拆分、提公因子、构造比例行或列；</li>
              <li>用替换行把余子式之和化为行列式；</li>
              <li>三对角行列式的两次展开与递推证明。</li>
            </ul>
          </div>
        </div>
        <aside className="objective-defer">
          <span className="objective-defer-label">可以放一放</span>
          <span>
            不必在第一次阅读时背下所有一般性的严格证明。先把定义、符号规则、性质的方向和计算步骤弄清楚；
            等做过一轮题后，再回头读证明，会顺很多。但“展开定理为什么成立”的 3 阶验证，要能自己写出来。
          </span>
        </aside>

        <h3>本章知识结构</h3>
        <KnowledgeMap />

        <h3>一条建议的学习路线</h3>
        <div className="route-steps">
          <div className="route-step">
            <span className="route-step-no">01</span>
            <div>
              <strong>先读问题和图，不急着记公式。</strong>
              <p>
                每节开头都有一个“先想一个问题”。允许自己先猜、先画、先算错；带着问题读定义，会比直接背定义更有感觉。
              </p>
            </div>
          </div>
          <div className="route-step">
            <span className="route-step-no">02</span>
            <div>
              <strong>动手做“实验”，再做“随堂检验”。</strong>
              <p>
                实验不是装饰：拖动排列、改动矩阵元素，看逆序数、面积、行列式值怎样一起变化。做完实验，合上解析，
                独立完成每节末尾的 4–5 道检验题。
              </p>
            </div>
          </div>
          <div className="route-step">
            <span className="route-step-no">03</span>
            <div>
              <strong>最后合上书写——按考试的方式。</strong>
              <p>
                读完 1.6 后，用“五层训练”查漏补缺，再拿“期中风格专项卷”限时模拟。写解答时把“用了哪条性质”写在旁边，
                这是大题拿步骤分的关键。
              </p>
            </div>
          </div>
        </div>

        <h3>页面上的几种标记</h3>
        <div className="legend-grid">
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--definition">定义 / 定理</span>
            <span>正式表述与适用条件。可以先看例子再回读。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--example">例题</span>
            <span>按“题目—思路—解—关键—易错—方法”展开，不只给结果。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--exam">考试视角</span>
            <span>这类知识在试卷上通常怎样出现、步骤分在哪里。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--lab">实验</span>
            <span>可拖动、可编辑、可实时观察的数学对象；先动手，再看结论。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--quiz">随堂检验</span>
            <span>答案与解析默认隐藏；独立提交后再看关键步骤与易错提醒。</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch legend-swatch--takeaway">带走这一点</span>
            <span>每节结束时的最小复习清单，不是全部重点，而是最容易忘的。</span>
          </div>
        </div>

        <div className="opener-cta">
          <div>
            <span className="opener-cta-kicker">Ready when you are</span>
            <p className="opener-cta-title">从“怎么给排列定一个符号”开始。</p>
            <p className="opener-cta-desc">
              如果暂时不想按顺序读，可以先翻到 <Link to="/exam">期中风格专项卷</Link> 看一眼题型，
              或到 <Link to="/guide">学习指南</Link> 看一个月的安排。
            </p>
          </div>
          <a href="#sec-1-1" className="btn btn--primary btn--large">
            进入 §1.1
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="opener-scope-note">
          <span className="opener-scope-label">先说明范围</span>
          <p>
            本章严格按《线性代数（第二版）》第一章的实际节次编写：全排列及其逆序数、<M>{String.raw`n`}</M>{' '}
            阶行列式的定义、行列式的性质、按行（列）展开、克拉默法则、内容概要与典型例题分析。
            正文、例题、图示与习题均为原创；书中的“专题”“考试视角”“五层训练”是为帮助你理解和应试而增加的，
            不属于原书正文。第二、三章已经完整编写；第四、五章目前只搭建了真实目录框架与衔接说明，尚未编写正文——我们不会用空章节凑数。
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
