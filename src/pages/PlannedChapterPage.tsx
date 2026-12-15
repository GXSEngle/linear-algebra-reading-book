import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookMarked, CircleDashed } from 'lucide-react';
import { TocList } from '@/components/textbook/TocList';
import { getChapter } from '@/content/book';

export function PlannedChapterPage() {
  const params = useParams<{ chapterId: string }>();
  const chapterId = Number(params.chapterId);
  const chapter = getChapter(chapterId);

  useEffect(() => {
    if (chapter) document.title = `${chapter.label} ${chapter.title}（待编写）｜线性代数：结构、计算与直觉`;
  }, [chapter]);

  if (!chapter) {
    return <Navigate to="/contents" replace />;
  }
  if (chapter.status === 'complete') {
    return <Navigate to={chapter.id === 1 ? '/' : `/chapter/${chapter.id}`} replace />;
  }

  return (
    <div className="standard-page">
      <div className="page-inner">
        <div className="page-topline">
          <Link to="/contents" className="page-topline-link">
            全书目录
          </Link>
          <span aria-hidden="true">/</span>
          <span>{chapter.label}</span>
        </div>

        <header className="planned-hero">
          <div className="planned-hero-meta">
            <span className="planned-chapter-no">Chapter {String(chapter.id).padStart(2, '0')}</span>
            <span className="status-badge status-badge--planned">
              <CircleDashed size={13} aria-hidden="true" />
              {chapter.statusLabel}
            </span>
          </div>
          <h1 className="planned-title">{chapter.title}</h1>
          <p className="planned-en">{chapter.english}</p>
          <p className="planned-blurb">{chapter.blurb}</p>
          <div className="planned-honesty">
            <BookMarked size={17} aria-hidden="true" />
            <p>
              这一页是<strong>真实的目录框架与衔接说明</strong>，不是已经写好的章节。
              第一至三章已经按同一标准完整写成；第四、五章不会用空段落或凑数内容假装完成。
            </p>
          </div>
        </header>

        <div className="planned-grid">
          <section className="planned-toc" aria-labelledby="planned-toc-title">
            <div className="planned-section-head">
              <h2 id="planned-toc-title">原书目录</h2>
              <span>按《线性代数（第二版）》实际节次整理</span>
            </div>
            <TocList items={chapter.toc} />
            <p className="planned-toc-note">
              上述节次名称与层级依据科学出版社公开书目信息核对；原书第六节为“内容概要与典型例题分析”，
              各章末尾另有习题。本书不编造原书页码、原文或例题。
            </p>
          </section>

          <aside className="planned-aside">
            <section aria-labelledby="planned-questions-title">
              <div className="planned-section-head planned-section-head--small">
                <h2 id="planned-questions-title">这一章要回答的问题</h2>
              </div>
              <ul className="planned-question-list">
                {chapter.questions?.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="planned-bridge-title">
              <div className="planned-section-head planned-section-head--small">
                <h2 id="planned-bridge-title">与前几章的关系</h2>
              </div>
              <ul className="planned-bridge-list">
                {chapter.bridge?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="planned-plan-title">
              <div className="planned-section-head planned-section-head--small">
                <h2 id="planned-plan-title">编写时将重点处理</h2>
              </div>
              <ul className="planned-plan-list">
                {chapter.plan?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <div className="planned-cta">
              <span className="planned-cta-kicker">现在可以做什么</span>
              <p>
                先把第一至三章读扎实。第二章的矩阵运算、秩与初等变换，第三章的向量组、基与坐标，
                是后面线性方程组和特征值计算的共同语言。
              </p>
              <div className="planned-cta-actions">
                <Link to="/chapter/3" className="btn btn--primary">
                  <ArrowLeft size={15} aria-hidden="true" />
                  回到第三章
                </Link>
                <Link to="/" className="btn btn--ghost">
                  第一章 · 行列式
                </Link>
                <Link to="/guide" className="btn btn--ghost">
                  看一个月路线
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <nav className="planned-pager" aria-label="章节切换">
          {chapter.id > 2 ? (
            <Link to={`/chapter/${chapter.id - 1}`} className="planned-pager-link">
              <span className="planned-pager-dir">上一章</span>
              <span>第{['一', '二', '三', '四', '五'][chapter.id - 2]}章</span>
            </Link>
          ) : (
            <Link to="/" className="planned-pager-link">
              <span className="planned-pager-dir">上一章</span>
              <span>第一章 · 行列式</span>
            </Link>
          )}
          {chapter.id < 5 ? (
            <Link to={`/chapter/${chapter.id + 1}`} className="planned-pager-link planned-pager-link--next">
              <span className="planned-pager-dir">下一章</span>
              <span>第{['一', '二', '三', '四', '五'][chapter.id]}章</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          ) : (
            <Link to="/contents" className="planned-pager-link planned-pager-link--next">
              <span className="planned-pager-dir">回到</span>
              <span>全书目录</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
