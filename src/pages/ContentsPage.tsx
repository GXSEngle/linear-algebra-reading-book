import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CircleDashed, ExternalLink, Sparkles } from 'lucide-react';
import { TocList } from '@/components/textbook/TocList';
import { bookInfo, chapters, getChapterBasePath } from '@/content/book';

export function ContentsPage() {
  useEffect(() => {
    document.title = '全书目录｜线性代数：结构、计算与直觉';
  }, []);

  return (
    <div className="standard-page contents-page">
      <div className="page-inner page-inner--wide">
        <div className="page-topline">
          {chapters.map(chapter => (
            <Link key={chapter.id} to={getChapterBasePath(chapter.id)} className="page-topline-link">
              {chapter.label} · {chapter.title}
            </Link>
          ))}
          <Link to="/finale" className="page-topline-link">终章 · 全书回顾</Link>
          <span aria-hidden="true">/</span>
          <span>全书目录</span>
        </div>

        <header className="contents-hero">
          <div className="contents-hero-copy">
            <span className="page-kicker">Contents · 五章与终章</span>
            <h1 className="contents-title">
              五章，
              <br />
              从“一个数”
              <br />
              走到<span className="nowrap">“空间的结构”</span>。
            </h1>
            <p className="contents-lede">
              这本精读本严格沿《线性代数（第二版）》的五章展开：行列式记录变换的伸缩，矩阵记录变换本身，
              向量空间研究方向与张成，线性方程组把一切落回“解”，相似矩阵与二次型则让变换显出最简单的形状。
              五个章节均可阅读。终章汇集知识大纲、公式、易错点和两套期末模拟。
            </p>
            <div className="contents-hero-actions">
              <Link to="/finale" className="btn btn--primary btn--large">
                <BookOpen size={17} aria-hidden="true" />
                进入终章 · 全书回顾
              </Link>
              <Link to="/" className="btn btn--ghost btn--large">
                从第一章开始
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className="contents-bookcard" aria-label="教材信息">
            <span className="contents-bookcard-kicker">Based on</span>
            <div className="contents-bookcard-title">{bookInfo.title}</div>
            <div className="contents-bookcard-sub">{bookInfo.subtitle}</div>
            <div className="contents-bookcard-rule" aria-hidden="true" />
            <dl className="contents-bookcard-meta">
              <div>
                <dt>依据教材</dt>
                <dd>朱玮、周光明、朱砾、谢清明《线性代数（第二版）》</dd>
              </div>
              <div>
                <dt>出版社</dt>
                <dd>科学出版社 · 2022 · ISBN 978-7-03-072939-2</dd>
              </div>
              <div>
                <dt>适用</dt>
                <dd>大学一年级 · 零基础 · 一个月 · 每天 2–3 小时 · 闭卷考试</dd>
              </div>
              <div>
                <dt>当前版本</dt>
                <dd>全书五章与终章 · 第四、五章原文待核对</dd>
              </div>
            </dl>
            <p className="contents-bookcard-note">
              本网页的正文、例题、图示与习题均为原创；教材目录用于对齐范围，不是对原书的复制。
            </p>
          </aside>
        </header>

        <div className="contents-status">
          <div className="contents-status-item contents-status-item--ready">
            <span className="contents-status-icon">
              <Sparkles size={15} aria-hidden="true" />
            </span>
            <div>
              <strong>第一章 行列式 · 已完整编写</strong>
              <span>6 节正文 · 8 个交互实验 · 随堂检验 29 题 · 五层训练 19 题 · 期中风格 100 分专项卷</span>
            </div>
          </div>
          <div className="contents-status-item contents-status-item--ready">
            <span className="contents-status-icon">
              <Sparkles size={15} aria-hidden="true" />
            </span>
            <div>
              <strong>第二章 矩阵 · 已完整编写</strong>
              <span>6 节正文（含 2.2 四个小节、2.5 三个小节）· 9 个交互实验 · 随堂检验 · 五层训练 20 题 · 带计时 100 分综合测试</span>
            </div>
          </div>
          <div className="contents-status-item contents-status-item--ready">
            <span className="contents-status-icon">
              <Sparkles size={15} aria-hidden="true" />
            </span>
            <div>
              <strong>第三章 向量空间 · 已完整编写</strong>
              <span>5 节正文（含 3.2 四个小节、3.3 两个小节、3.5 两个小节）· 6 个交互实验 · 随堂检验 31 题 · 五层训练 20 题 · 带计时 100 分综合测试</span>
            </div>
          </div>
          {[
            ['第四章 线性方程组', '5 节正文 · 6 个交互实验 · 五层训练 20 题 · 100 分综合测试', '/chapter/4'],
            ['第五章 相似矩阵与二次型', '5 节正文 · 3 个交互实验 · 五层训练 15 题 · 带计时 100 分综合测试', '/chapter/5'],
            ['终章 从理解到掌握', '全书知识地图 · 28 项复习索引 · 公式速查 · 期末模拟试卷 A、B', '/finale'],
          ].map(([title,description,to]) => (
            <Link className="contents-status-item contents-status-item--ready" key={to} to={to}>
              <span className="contents-status-icon"><Sparkles size={15} aria-hidden="true"/></span>
              <div><strong>{title} · 已开放</strong><span>{description}</span></div>
            </Link>
          ))}
        </div>

        <div className="contents-list">
          {chapters.map((chapter) => (
            <article
              key={chapter.id}
              className={`contents-chapter${chapter.status === 'complete' ? ' is-ready' : ''}`}
            >
              <div className="contents-chapter-marker" aria-hidden="true">
                <span className="contents-chapter-big">{String(chapter.id).padStart(2, '0')}</span>
                <span className="contents-chapter-label">{chapter.label}</span>
              </div>
              <div className="contents-chapter-main">
                <div className="contents-chapter-head">
                  <div>
                    <h2 className="contents-chapter-title">
                      {chapter.title}
                      <span className="contents-chapter-en">{chapter.english}</span>
                    </h2>
                    <p className="contents-chapter-blurb">{chapter.blurb}</p>
                  </div>
                  <span
                    className={`status-badge ${
                      chapter.status === 'complete' ? 'status-badge--ready' : 'status-badge--planned'
                    }`}
                  >
                    {chapter.status === 'complete' ? (
                      <Sparkles size={13} aria-hidden="true" />
                    ) : (
                      <CircleDashed size={13} aria-hidden="true" />
                    )}
                    {chapter.statusLabel}
                  </span>
                </div>

                <div className="contents-chapter-body">
                  <TocList items={chapter.toc} />
                  <div className="contents-chapter-action">
                    {chapter.status === 'complete' ? (
                      chapter.id === 1 ? (
                        <>
                          <Link to="/" className="btn btn--primary">
                            开始阅读第一章
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                          <Link to="/practice" className="btn btn--ghost">
                            五层训练
                          </Link>
                          <Link to="/exam" className="btn btn--ghost">
                            期中风格专项卷
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link to={`/chapter/${chapter.id}`} className="btn btn--primary">
                            开始阅读{chapter.label}
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                          <Link to={`/chapter/${chapter.id}/practice`} className="btn btn--ghost">
                            五层训练
                          </Link>
                          <Link to={`/chapter/${chapter.id}/exam`} className="btn btn--ghost">
                            综合测试 · 100 分
                          </Link>
                        </>
                      )
                    ) : (
                      <>
                        <Link to={`/chapter/${chapter.id}`} className="btn btn--outline">
                          查看{chapter.label}目录与衔接
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                        <span className="contents-chapter-action-note">正文待编写 · 当前仅展示真实目录</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="contents-notes" aria-labelledby="contents-notes-title">
          <h2 id="contents-notes-title">关于目录、范围与命题参考</h2>
          <div className="contents-notes-grid">
            <div>
              <h3>目录核对</h3>
              <p>
                五章的章名、节次与小节层级，均按科学出版社公开书目信息中的《线性代数（第二版）》目录整理；
                第一章的六个节次、第二章的六个节次（含 2.2 的四个小节与 2.5 的三个小节）、第三章的五个节次（含 3.2 的四个小节、3.3 的两个小节、3.5 的两个小节）与原书一致。
                原书没有单独的“伴随矩阵”一节，本书按真实目录把它作为 §2.3 逆矩阵的核心专题；第三章真实目录中的 §3.2.4「正交向量组」也已完整编写。
                我们没有引用或改写原书正文、例题与页码，书中的讲解、例子与图均为原创；本地没有教材原文，第三章目录依据公开书目与馆藏书目核对，不编造原书定理编号或例题。
              </p>
              <a
                className="text-link text-link--external"
                href="https://aijiaocai.com/textbook/details?textbook_id=2789792"
                target="_blank"
                rel="noreferrer"
              >
                查看公开教材目录信息
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
            <div>
              <h3>期中试卷只作风格参考</h3>
              <p>
                书中的“考试视角”“五层训练”“期中风格专项卷”与“综合测试”，参考了你提供的湘潭大学计算机学院期中试卷的题型、
                分值结构与命题习惯，但没有照搬任何一道题。期中卷出现的内容不等于期末考试范围；
                后续章节的训练也会以实际教学范围为准，不擅自扩张。
              </p>
              <Link to="/guide#exam-style" className="text-link">
                看命题风格分析
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h3>学习顺序建议</h3>
              <p>
                第一章按“全排列 → 定义 → 性质 → 展开 → 克拉默法则 → 综合”的顺序写；第二章按
                “概念 → 运算 → 逆与伴随 → 分块 → 秩与初等变换 → 综合”的顺序写；第三章按
                “n 维向量 → 线性表示与等价 → 相关/无关 → 正交 → 极大无关组与秩 → 行秩=列秩 → 基/维数/坐标 → 综合”的顺序写。
                每一节先用问题引入，再给定义和例题，节末用随堂检验收束。建议按第一、二、三章顺序阅读；如果期中临近，可优先把矩阵的逆/伴随/秩与向量组的相关性、秩练熟。
              </p>
              <Link to="/guide#month-plan" className="text-link">
                看一个月学习路线
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <div className="contents-footer-cta">
          <div>
            <span className="page-kicker">Start reading</span>
            <p className="contents-footer-title">从终章开始全书复习与期末实战。</p>
          </div>
          <div className="exam-after-actions">
            <Link to="/" className="btn btn--ghost btn--large">
              第一章 · 行列式
            </Link>
            <Link to="/finale" className="btn btn--primary btn--large">
              进入终章 · 全书回顾
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
