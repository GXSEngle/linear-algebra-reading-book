import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, Target } from 'lucide-react';
import { M } from '@/components/ui/Tex';

const examStructure = [
  { type: '选择题', count: '6 题 × 4 分', score: '24 分', note: '概念、性质辨析与短计算' },
  { type: '填空题', count: '5 题 × 4 分', score: '20 分', note: '通式、条件、快速计算' },
  { type: '应用题', count: '7 题', score: '56 分', note: '行列式计算、证明与矩阵综合' },
];

const examObservations = [
  {
    title: '送分题不“送”粗心',
    text: '第一题就是逆序数，第一道填空题是特殊排列的逆序数通式。概念题分值不高，但一旦符号或定义不清，就会在最不该丢的地方失分。',
  },
  {
    title: '中档题考“先看结构”',
    text: '行列式的选择题与计算题，很少让你硬算到底：先观察行、列之间的关系，再决定交换、拆分、提公因子还是化三角。结构识别比计算速度更值钱。',
  },
  {
    title: 'n 阶与递推是拉分点',
    text: '三角行列式、三对角行列式与两次展开的递推，是应用题里的稳定题型。它们要求你写清楚递推的起点与归纳过程，而不是只写一个答案。',
  },
  {
    title: '余子式可以“反过来”求',
    text: '代数余子式之和，往往不是逐个去算，而是把系数填回某一行（列），转化成一个新的行列式；当新行与另一行成比例或相同时，结果立刻为 0。',
  },
  {
    title: '矩阵是第二主战场',
    text: '伴随矩阵、可逆判定、矩阵方程、秩、矩阵幂与逆矩阵恒等变形，在这份卷子里占了大量分值。它们属于第二章，现已完整讲解：从 §2.1 的概念到 §2.6 的综合例题，并配套 9 个实验、五层训练与带计时的 100 分综合测试。每一步都会用到第一章的行列式与矩阵行列式性质。',
  },
];

const fiveLayers = [
  {
    code: 'L1',
    name: '概念识别',
    desc: '选择题、判断题、性质辨析；先保证定义、条件与符号不出错。',
    use: '每节随堂检验的前 1–2 题、五层训练 L1。',
  },
  {
    code: 'L2',
    name: '基础计算',
    desc: '二阶/三阶直接计算、公式应用、简单填空；要求一次算对。',
    use: '随堂检验中的计算题、五层训练 L2。',
  },
  {
    code: 'L3',
    name: '性质运用',
    desc: '化三角、按行/列拆分、提公因子、构造比例行或列、矩阵方程配项。',
    use: '正文例题、五层训练 L3、专项卷选择/填空的中档题。',
  },
  {
    code: 'L4',
    name: '综合计算',
    desc: '高阶行列式、三对角递推、余子式求和、矩阵方程与伴随/秩综合。',
    use: '五层训练 L4、专项卷应用题、第二章综合测试计算题。',
  },
  {
    code: 'L5',
    name: '规律探索与证明',
    desc: '含参数问题、n 阶通式、归纳与递推、抽象矩阵证明与方程。',
    use: '五层训练 L5、专项卷最后两题、第二章综合题与证明。',
  },
];

const weekOne = [
  {
    day: 'Day 1',
    task: '§1.1 全排列与逆序数；§1.2.1–1.2.2 二阶与三阶行列式',
    goal: '会数逆序对；能解释二阶行列式为什么是 ad − bc；完成实验 1.1–1.3。',
    time: '2.5 h',
  },
  {
    day: 'Day 2',
    task: '§1.2.3–1.2.4 n 阶行列式的定义与其他形式',
    goal: '能写出通项与符号；会用定义判断三角行列式；完成本节随堂检验。',
    time: '2.5 h',
  },
  {
    day: 'Day 3',
    task: '§1.3 行列式的性质',
    goal: '分清交换、倍乘、倍加分别如何改变值；完成实验 1.4–1.5；重做性质例题。',
    time: '2.5 h',
  },
  {
    day: 'Day 4',
    task: '§1.4 余子式、代数余子式与按行（列）展开',
    goal: '会画余子式、写代数余子式；能独立验证 3 阶展开；完成实验 1.6。',
    time: '2.5 h',
  },
  {
    day: 'Day 5',
    task: '§1.4 递推专题；§1.5 克拉默法则',
    goal: '会写三对角递推的起点与通式；能判断方程组何时有唯一解；完成实验 1.7–1.8。',
    time: '2.5 h',
  },
  {
    day: 'Day 6',
    task: '§1.6 内容概要与典型例题；五层训练 L1–L3',
    goal: '把“看到什么结构、先做什么变换”写成清单；限时完成基础与性质题。',
    time: '2.5 h',
  },
  {
    day: 'Day 7',
    task: '五层训练 L4–L5；期中风格专项卷（限时 120 分钟）',
    goal: '按考试方式写完整步骤；对照评分要点批改；把错题按“错因”归类。',
    time: '3 h',
  },
];

const laterWeeks = [
  {
    week: 2, start: 8, title: '第二章 矩阵', summary: '读完六节正文，练熟逆矩阵、秩与矩阵方程，再闭卷完成章节测试。',
    links: [['打开第二章','/chapter/2'],['五层训练','/chapter/2/practice'],['综合测试','/chapter/2/exam']],
    days: [
      ['§2.1 矩阵概念；§2.2 加法与数乘；实验 2.1–2.2。','能判断矩阵形状、运算条件，正确计算线性组合。','2 h'],
      ['§2.2 矩阵乘法与转置；实验 2.3–2.4。','能按行乘列，写出乘积形状并说明乘法为何通常不可交换。','2.5 h'],
      ['§2.3 逆矩阵与伴随；实验 2.5–2.6。','能判可逆、用伴随法求逆，并正确区分矩阵方程的左乘与右乘。','2.5 h'],
      ['§2.4 分块矩阵；实验 2.7；开始 §2.5。','能检查分块是否相容，对块对角阵求逆，辨认阶梯形和主元。','2.5 h'],
      ['§2.5 初等矩阵、增广矩阵求逆、含参数秩；实验 2.8–2.9。','能用行变换求逆和求秩，在除参数前讨论零值。','3 h'],
      ['§2.6 综合例题；五层训练 L1–L3。','看到新题能选乘法、分块或消元，并能独立复算例题。','2.5 h'],
      ['五层训练 L4–L5；第二章综合测试；复查第一章错题。','120 分钟闭卷完成测试，标记运算顺序、符号和条件三类失分。','3 h'],
    ],
  },
  {
    week: 3, start: 15, title: '第三章 向量空间', summary: '从线性表示走到秩、基与坐标，最后用章节测试检验解题步骤。',
    links: [['打开第三章','/chapter/3'],['五层训练','/chapter/3/practice'],['综合测试','/chapter/3/exam']],
    days: [
      ['§3.1 向量与线性运算；§3.2.1 线性表示与等价；实验 3.1。','能把线性表示写成系数方程，并说明两组向量何时张成同一空间。','2 h'],
      ['§3.2.2–3.2.3 相关性与判定；实验 3.2；随堂题。','能给出非平凡线性关系，或用秩说明向量组无关。','2.5 h'],
      ['§3.2.4 正交向量组；实验 3.3。','能按内积计算投影，逐步施密特正交化并检查是否已单位化。','2.5 h'],
      ['§3.3 极大无关组、行秩与列秩；实验 3.4–3.5。','能在阶梯形中读主元编号，再从原矩阵选出极大无关组。','2.5 h'],
      ['§3.4 基、维数与坐标；实验 3.6。','能根据三个条件判断基，并用基矩阵求同一向量的新坐标。','2.5 h'],
      ['§3.5 综合例题；五层训练 L1–L3。','能在秩、相关性、表示系数和坐标之间选合适切入点。','2.5 h'],
      ['五层训练 L4–L5；第三章综合测试；回看前两章错题。','120 分钟闭卷完成测试，整理一份下周求基础解系前要复习的错题。','3 h'],
    ],
  },
  {
    week: 4, start: 22, title: '第四、五章与终章', summary: '先打通方程组到特征空间，再用末三天完成两次闭卷模拟和订正。',
    links: [['打开第四章','/chapter/4'],['打开第五章','/chapter/5'],['全书复习','/finale'],['模拟 A','/finale/exam/A'],['模拟 B','/finale/exam/B']],
    days: [
      ['§4.1 高斯消元与解的判定；§4.2 齐次方程组。','能判无解、唯一解、无穷多解，并独立求一组基础解系。','3 h'],
      ['§4.3–4.5 非齐次通解、投入产出与参数；第四章分层题。','能把通解拆成特解加齐次方向，代回原组检查；能解释模型中的常数项。','3 h'],
      ['§5.1 特征值与特征向量；特征方向实验。','能从特征方程找到实根，求对应的基础解系并代入验证。','2.5 h'],
      ['§5.2 相似、对角化与实对称矩阵；复做施密特。','能按相同顺序构造 P、D，检验 AP=PD；实对称情形能检查 QᵀQ=I。','3 h'],
      ['§5.3–5.4 二次型、标准形、规范形及正定；等高线实验。','能从交叉项写出对称矩阵，按要求配方或正交变换，并判定参数边界。','3 h'],
      ['§5.5 综合例题；第五章诊断；终章知识地图及公式快查。','能说明何时用相似、何时用合同，列出五章各一项薄弱点。','2.5 h'],
      ['期末模拟试卷 A；交卷后对照计算题评分要点。','用 120 分钟形成首次诊断，列出前三类失分。','3 h'],
      ['回到终章按错题筛选知识点；合上解析重算 A 中的错题。','能重新独立写出错题关键步骤，特别检查公式条件和参数分支。','2.5 h'],
      ['期末模拟试卷 B；完成考前自查。','用同样的限时检验弱项是否改进，留下最后一份公式与错因清单。','3 h'],
    ],
  },
];

export function GuidePage() {
  const location = useLocation();

  useEffect(() => {
    document.title = '学习指南｜线性代数：结构、计算与直觉';
  }, []);

  useEffect(() => {
    if (!location.hash) return undefined;
    const timer = window.setTimeout(() => {
      const element = document.getElementById(location.hash.replace(/^#/, ''));
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="standard-page guide-page">
      <div className="page-inner">
        <div className="page-topline">
          <Link to="/chapter/3" className="page-topline-link">
            第三章 · 向量空间
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/chapter/2" className="page-topline-link">
            第二章 · 矩阵
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/" className="page-topline-link">
            第一章 · 行列式
          </Link>
          <span aria-hidden="true">/</span>
          <span>学习指南</span>
        </div>

        <header className="guide-hero">
          <span className="page-kicker">Study guide · 先读这一页，再开始</span>
          <h1 className="guide-title">
            一个月，
            <br />
            把线性代数读成自己的。
          </h1>
          <p className="guide-lede">
            你不需要先“喜欢数学”，也不需要先补一堆预备知识。你需要的是一套可持续的节奏：
            每天 2–3 小时，先理解问题，再动手算，最后按考试的方式写出来。这个页面把路线、命题观察和训练方法一次讲清楚。
          </p>
          <div className="guide-meta-row">
            <span>
              <Clock3 size={14} aria-hidden="true" /> 每天 2–3 小时
            </span>
            <span>
              <CalendarDays size={14} aria-hidden="true" /> 30 天
            </span>
            <span>
              <Target size={14} aria-hidden="true" /> 闭卷 · 目标 90+
            </span>
            <span>零基础友好</span>
          </div>
          <div className="guide-toc">
            <a href="#month-plan">01 · 一个月路线</a>
            <a href="#exam-style">02 · 命题观察</a>
            <a href="#five-layers">03 · 五层训练</a>
            <a href="#daily-rhythm">04 · 每日节奏</a>
            <a href="#status">05 · 完成度与边界</a>
          </div>
        </header>

        <section className="guide-section" id="month-plan" aria-labelledby="month-plan-title">
          <div className="guide-section-head">
            <span className="guide-section-no">01</span>
            <div>
              <h2 id="month-plan-title">一个月路线：五章学习与期末实战</h2>
              <p className="guide-section-lede">
                前三周分别学习行列式、矩阵和向量空间。第四阶段把这些方法用于方程组、特征值与二次型，
                最后通过两套模拟卷检验复习效果。每天先读与算，再写下当天能独立完成的一类题。
              </p>
            </div>
          </div>

          <div className="plan-note">
            <strong>如果你的期中考试临近：</strong>
            先完成第一周与第二周（第一章 + 第二章，均已完整编写）。这份期中卷里矩阵相关分值很高，不要为了赶第三章而跳过矩阵。
            第三周再进入向量空间；期中之后再按第四周推进，准备期末综合。
          </div>

          <div className="week-block">
            <div className="week-head">
              <span className="week-badge">Week 1</span>
              <div>
                <h3>第一章 行列式 · 可立即执行</h3>
                <p>读完 6 节正文，做完 8 个实验，完成五层训练与 100 分专项卷。</p>
              </div>
            </div>
            <div className="day-table-wrap">
              <table className="editorial-table day-table">
                <thead>
                  <tr>
                    <th scope="col">日期</th>
                    <th scope="col">今天做什么</th>
                    <th scope="col">结束时应该能做到</th>
                    <th scope="col">时长</th>
                  </tr>
                </thead>
                <tbody>
                  {weekOne.map((row) => (
                    <tr key={row.day}>
                      <td className="day-cell">{row.day}</td>
                      <td>{row.task}</td>
                      <td>{row.goal}</td>
                      <td className="time-cell">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="week-links">
              <Link to="/" className="btn btn--primary">
                打开第一章
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/practice" className="btn btn--ghost">
                五层训练
              </Link>
              <Link to="/exam" className="btn btn--ghost">
                期中风格专项卷
              </Link>
            </div>
          </div>

          {laterWeeks.map(week => (
            <div className="week-block" key={week.week}>
              <div className="week-head">
                <span className="week-badge">Week {week.week}</span>
                <div><h3>{week.title}</h3><p>{week.summary}</p></div>
              </div>
              <div className="day-table-wrap">
                <table className="editorial-table day-table">
                  <thead><tr>
                    <th scope="col">日期</th><th scope="col">今天做什么</th>
                    <th scope="col">结束时应该能做到</th><th scope="col">时长</th>
                  </tr></thead>
                  <tbody>{week.days.map(([task,goal,time],i) => (
                    <tr key={week.start+i}>
                      <td className="day-cell">Day {week.start+i}</td><td>{task}</td>
                      <td>{goal}</td><td className="time-cell">{time}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
              <div className="week-links">{week.links.map(([label,to],i) => (
                <Link key={to} to={to} className={`btn btn--${i===0?'primary':'ghost'}`}>
                  {label}{i===0&&<ArrowRight size={15} aria-hidden="true"/>}
                </Link>
              ))}</div>
            </div>
          ))}
        </section>

        <section className="guide-section" id="exam-style" aria-labelledby="exam-style-title">
          <div className="guide-section-head">
            <span className="guide-section-no">02</span>
            <div>
              <h2 id="exam-style-title">从一份期中卷，看老师怎么考</h2>
              <p className="guide-section-lede">
                下面只分析你提供的湘潭大学计算机学院《线性代数》期中试卷的题型、分值结构与命题习惯。
                我们不复述、不照搬其中任何一道题，也不把这份卷子的范围当成期末考试范围。
              </p>
            </div>
          </div>

          <div className="exam-analysis-grid">
            <div className="exam-structure">
              <h3 className="mini-heading">卷面结构</h3>
              <div className="exam-structure-total">
                <span className="exam-total-number">120</span>
                <span className="exam-total-unit">分钟 · 闭卷</span>
                <span className="exam-total-score">满分 100 分</span>
              </div>
              <table className="editorial-table">
                <thead>
                  <tr>
                    <th scope="col">题型</th>
                    <th scope="col">题量</th>
                    <th scope="col">分值</th>
                    <th scope="col">主要功能</th>
                  </tr>
                </thead>
                <tbody>
                  {examStructure.map((row) => (
                    <tr key={row.type}>
                      <td>
                        <strong>{row.type}</strong>
                      </td>
                      <td>{row.count}</td>
                      <td>{row.score}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="exam-caveat">
                <CheckCircle2 size={15} aria-hidden="true" />
                观察：基础题比例不低，但应用题的 56 分才是拉开差距的地方；时间轴只有 120 分钟，计算必须“先化简、再动笔”。
              </p>
            </div>

            <div className="exam-observations">
              <h3 className="mini-heading">五个明显的命题习惯</h3>
              <ol className="exam-observation-list">
                {examObservations.map((item, index) => (
                  <li key={item.title}>
                    <span className="observation-no">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="exam-map">
            <h3 className="mini-heading">这些能力在哪里练</h3>
            <div className="table-scroll">
              <table className="editorial-table exam-map-table">
                <thead>
                  <tr>
                    <th scope="col">试卷中观察到的题型</th>
                    <th scope="col">对应章节</th>
                    <th scope="col">本书中的训练位置</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>排列逆序数与奇偶性（含通式）</td>
                    <td>第一章 §1.1</td>
                    <td>实验 1.1；随堂检验 1.1；五层训练 L1/L5</td>
                  </tr>
                  <tr>
                    <td>行列式性质、变换与按行（列）拆分</td>
                    <td>第一章 §1.3</td>
                    <td>实验 1.4–1.5；例题组；五层训练 L3</td>
                  </tr>
                  <tr>
                    <td>三角、三对角与递推行列式</td>
                    <td>第一章 §1.2 / §1.4</td>
                    <td>实验 1.7；1.4 递推专题；五层训练 L4/L5</td>
                  </tr>
                  <tr>
                    <td>余子式、代数余子式与求和</td>
                    <td>第一章 §1.4</td>
                    <td>实验 1.6；替换行方法；专项卷应用题</td>
                  </tr>
                  <tr>
                    <td>伴随矩阵、可逆判定、秩、矩阵方程、矩阵幂</td>
                    <td>第二章 §2.2–§2.5（已完整编写）</td>
                    <td>实验 2.3–2.9；例题 2.10–2.36；五层训练 L1–L5；第二章综合测试</td>
                  </tr>
                  <tr>
                    <td>向量组的线性相关、秩、极大无关组、基与坐标</td>
                    <td>第三章 §3.2–§3.4（已完整编写）</td>
                    <td>实验 3.1–3.6；例题 3.6–3.29；五层训练 L1–L5；第三章综合测试</td>
                  </tr>
                  <tr>
                    <td>特征值、对角化、二次型</td>
                    <td>第五章</td>
                    <td>第五章结合第一章行列式与矩阵性质训练</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="exam-map-note">
              这张表只说明“能力对应到哪里”，不表示期末必考，也不表示期中没出现的知识不用学。
              后续章节的习题会继续参考这种“先结构、后计算、再综合”的风格，但范围以课程实际要求为准。
            </p>
          </div>
        </section>

        <section className="guide-section" id="five-layers" aria-labelledby="five-layers-title">
          <div className="guide-section-head">
            <span className="guide-section-no">03</span>
            <div>
              <h2 id="five-layers-title">五层训练：每道题都有它的位置</h2>
              <p className="guide-section-lede">
                不是所有题都值得花同样的时间。五层结构帮你判断：现在是在补概念、练手速、学方法，还是在冲综合与证明。
                正文里的随堂检验负责“及时反馈”，五层训练负责“系统查漏”，专项卷负责“按考试方式输出”。
              </p>
            </div>
          </div>
          <div className="layers-list">
            {fiveLayers.map((layer) => (
              <div key={layer.code} className="layer-row">
                <div className="layer-code">{layer.code}</div>
                <div className="layer-main">
                  <h3>{layer.name}</h3>
                  <p>{layer.desc}</p>
                </div>
                <div className="layer-use">
                  <span>怎么用</span>
                  <p>{layer.use}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="training-order">
            <h3 className="mini-heading">建议使用顺序</h3>
            <ol>
              <li>
                <strong>读完一节 → 做随堂检验。</strong> 先独立提交，再看“解题关键”和“易错提醒”；错题当场重做一次。
              </li>
              <li>
                <strong>读完一章 → 做五层训练。</strong> 从 L1 顺次做到 L5；L4/L5 如果卡住，回到对应小节例题，不要直接看答案。
              </li>
              <li>
                <strong>最后 → 限时做专项卷。</strong> 120 分钟，闭卷，按考试格式写步骤；批改时不仅看对错，还看“步骤分”。
              </li>
              <li>
                <strong>建立错题本。</strong> 每条只记四件事：题目、错因、关键一步、对应知识点。隔天与隔周各重做一次。
              </li>
            </ol>
          </div>
        </section>

        <section className="guide-section" id="daily-rhythm" aria-labelledby="daily-rhythm-title">
          <div className="guide-section-head">
            <span className="guide-section-no">04</span>
            <div>
              <h2 id="daily-rhythm-title">每天 2–3 小时，怎么用</h2>
              <p className="guide-section-lede">
                不要连续三小时只“看”。数学的掌握发生在你合上页面、自己写出来的那一刻。
                下面是一个 2.5 小时的参考节奏，可以按你的课表前后挪动。
              </p>
            </div>
          </div>
          <div className="rhythm-grid">
            <div className="rhythm-timeline">
              <div className="rhythm-item">
                <span className="rhythm-time">20 min</span>
                <div>
                  <strong>回忆昨天</strong>
                  <p>不看书写出昨天的定义、公式与一条性质；写不出来的地方，才是今天要补的。</p>
                </div>
              </div>
              <div className="rhythm-item">
                <span className="rhythm-time">50 min</span>
                <div>
                  <strong>读新内容 + 跟做例题</strong>
                  <p>先读问题和图，再读定义；例题遮住解答，自己先写关键一步。</p>
                </div>
              </div>
              <div className="rhythm-item">
                <span className="rhythm-time">30 min</span>
                <div>
                  <strong>动手实验 + 随堂检验</strong>
                  <p>至少完成本节实验；随堂检验错题要当场重做，而不是只看解析。</p>
                </div>
              </div>
              <div className="rhythm-item">
                <span className="rhythm-time">40 min</span>
                <div>
                  <strong>独立计算</strong>
                  <p>从五层训练或教材习题里选 2–3 道，完整写到纸上；重点练步骤与检查。</p>
                </div>
              </div>
              <div className="rhythm-item">
                <span className="rhythm-time">10 min</span>
                <div>
                  <strong>收束</strong>
                  <p>用一句话总结今天学的“结构识别规则”，把错题记入错题本。</p>
                </div>
              </div>
            </div>
            <aside className="rhythm-aside">
              <h3>三个不要</h3>
              <ul>
                <li>
                  <strong>不要只看不写。</strong> 看懂例题不等于会写；计算题必须落到纸上。
                </li>
                <li>
                  <strong>不要跳过符号检查。</strong> 行列式交换两行要变号、展开要乘 (−1)^(i+j)；错一个符号，整题归零。
                </li>
                <li>
                  <strong>不要用克拉默法则硬解所有方程组。</strong> 它只适用于“方程个数 = 未知量个数且 D ≠ 0”的情形；一般情形留给第四章的高斯消元法。
                </li>
              </ul>
              <div className="rhythm-weekly">
                <span className="rhythm-weekly-label">每周一次</span>
                <p>选一个整块时间，合上书做一套限时卷；批改后只重做错题与“蒙对”的题。</p>
              </div>
            </aside>
          </div>
        </section>

        <section className="guide-section" id="status" aria-labelledby="status-title">
          <div className="guide-section-head">
            <span className="guide-section-no">05</span>
            <div>
              <h2 id="status-title">完成度与边界：我们做了什么，没做什么</h2>
              <p className="guide-section-lede">
                第一至三章已经完整编写；第四、五章目前只给出真实目录与衔接说明。下面是当前可用的内容与明确的缺口。
              </p>
            </div>
          </div>
          <div className="status-grid">
            <div className="status-card status-card--done">
              <div className="status-card-head">
                <span className="status-dot status-dot--done" aria-hidden="true" />
                <h3>第一章 · 已完整编写</h3>
              </div>
              <ul>
                <li>§1.1–§1.6 正文，严格对齐原书第一章节次；</li>
                <li>8 个交互实验：排列、二阶面积、三阶展开、性质、拆分、余子式、递推、克拉默；</li>
                <li>每节 4–5 道随堂检验，含单选、多选、数值、表达式、排序、矩阵等题型；</li>
                <li>五层训练（L1–L5）与一份 100 分、120 分钟风格的专项卷；</li>
                <li>章节导言、学习目标、知识结构图、典型例题、总结与自测入口。</li>
              </ul>
            </div>
            <div className="status-card status-card--done">
              <div className="status-card-head">
                <span className="status-dot status-dot--done" aria-hidden="true" />
                <h3>第二章 矩阵 · 已完整编写</h3>
              </div>
              <ul>
                <li>§2.1–§2.6 正文，严格对齐原书第二章节次（含 2.2 四个小节、2.5 三个小节）；</li>
                <li>9 个交互实验：类型、线性运算、乘法、非交换性、逆矩阵、伴随矩阵、分块、秩、初等变换求逆；</li>
                <li>每节 4–6 道随堂检验，覆盖单选、多选、判断、数值、表达式、多空、矩阵等题型；</li>
                <li>五层训练 20 题（17 自动判分 + 3 书面）；带计时、自动判分与步骤自评的 100 分综合测试；</li>
                <li>章首知识地图、方法决策图、§2.6 综合例题与考试视角。</li>
              </ul>
              <Link to="/chapter/2" className="text-link">
                打开第二章
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="status-card status-card--done">
              <div className="status-card-head">
                <span className="status-dot status-dot--done" aria-hidden="true" />
                <h3>第三章 向量空间 · 已完整编写</h3>
              </div>
              <ul>
                <li>§3.1–§3.5 正文，严格对齐原书第三章节次（含 3.2 四个小节、3.3 两个小节、3.5 两个小节）；</li>
                <li>6 个交互实验：线性组合、线性相关性、正交化、向量组秩、极大无关组、基与坐标；</li>
                <li>36 道原创例题、31 道随堂检验，覆盖相关/无关、表示、秩、基与坐标、正交化；</li>
                <li>五层训练 20 题（17 自动 + 3 书面）；带计时、自动判分与步骤自评的 100 分综合测试；</li>
                <li>章首知识地图、方法决策图与 §3.5 综合例题。</li>
              </ul>
              <Link to="/chapter/3" className="text-link">
                打开第三章
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="status-card">
              <div className="status-card-head">
                <span className="status-dot" aria-hidden="true" />
                <h3>第四、五章与终章 · 已开放</h3>
              </div>
              <ul>
                <li>第四、五章沿用原有书目目录，教材正文范围待逐页核对。</li>
                <li>第四章有消元与通解等实验，第五章有特征方向、正交化与二次型实验。</li>
                <li>终章提供可检索的复习大纲、公式速查以及两套独立模拟。</li>
                <li>第四章讲高斯消元与解的结构，第五章讲特征值、相似与二次型。</li>
              </ul>
              <Link to="/contents" className="text-link">
                查看全书五章目录
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="guide-final">
            <div>
              <span className="page-kicker">Now begin</span>
              <p className="guide-final-title">从当前章节开始，完成当天目标后再打开心得与错题。</p>
            </div>
            <div className="exam-after-actions">
              <Link to="/chapter/2" className="btn btn--ghost btn--large">
                第二章 · 矩阵
              </Link>
              <Link to="/finale" className="btn btn--primary btn--large">
                进入终章 · 全书回顾
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
