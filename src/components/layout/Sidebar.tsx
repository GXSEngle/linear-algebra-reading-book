import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import {
  chapters,
  getChapterBasePath,
  getChapterUtilityPaths,
} from '@/content/book';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  activeAnchor: string;
  progress: number;
}

function readingChapterId(pathname: string): number | null {
  if (pathname === '/' || pathname === '/chapter/1') return 1;
  if (pathname === '/chapter/2') return 2;
  if (pathname === '/chapter/3') return 3;
  if (pathname === '/chapter/4') return 4;
  if (pathname === '/chapter/5') return 5;
  return null;
}

export function Sidebar({ open, onClose, activeAnchor, progress }: SidebarProps) {
  const location = useLocation();
  const currentReadingChapter = readingChapterId(location.pathname);
  const onReading = currentReadingChapter !== null;
  const pathChapterMatch = location.pathname.match(/^\/chapter\/(\d+)(?:\/|$)/);
  const pathChapterId = pathChapterMatch ? Number(pathChapterMatch[1]) : null;
  const activeChapterId =
    currentReadingChapter ??
    (pathChapterId && pathChapterId <= 5 ? pathChapterId : 1);
  const percent = Math.round(progress * 100);
  const completedChapters = chapters.filter((chapter) => chapter.status === 'complete');
  const plannedChapters = chapters.filter((chapter) => chapter.status === 'planned');

  const scrollToAnchor = (anchor: string, chapterId: number) => {
    const element = document.getElementById(anchor);
    if (!element) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `${getChapterBasePath(chapterId)}#${anchor}`);
  };

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    anchor: string,
    chapterId: number,
  ) => {
    if (currentReadingChapter === chapterId) {
      event.preventDefault();
      onClose();
      scrollToAnchor(anchor, chapterId);
    } else {
      onClose();
    }
  };

  const anchorClass = (anchor: string, chapterId: number) => {
    if (currentReadingChapter !== chapterId) return 'side-link';
    return activeAnchor === anchor ? 'side-link is-active' : 'side-link';
  };

  return (
    <aside id="book-navigation" className={`sidebar${open ? ' is-open' : ''}`} aria-label="全书导航">
      <div className="sidebar-top">
        <Link to="/" className="brand" onClick={onClose} aria-label="线性代数 · 返回第一章">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 44 44" width="38" height="38" fill="none">
              <rect x="1" y="1" width="42" height="42" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.28" />
              <path d="M8 32 L24 9 L36 15 L20 38 Z" fill="var(--teal)" opacity="0.16" />
              <path d="M8 32 L24 9 L36 15 L20 38 Z" stroke="var(--teal)" strokeWidth="1.6" />
              <path d="M14 8 V36 M6 15 H38" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
              <circle cx="24" cy="9" r="2" fill="var(--rust)" />
              <circle cx="36" cy="15" r="2" fill="var(--rust)" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">线性代数</span>
            <span className="brand-sub">结构、计算与直觉</span>
          </span>
        </Link>
        <button type="button" className="sidebar-close" onClick={onClose} aria-label="关闭目录">
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-scroll">
        <Link
          to="/contents"
          className={`side-top-link${location.pathname === '/contents' ? ' is-active' : ''}`}
          onClick={onClose}
        >
          <span>全书目录</span>
          <span className="side-top-link-en">Contents</span>
        </Link>

        <Link to="/finale" className="side-top-link" onClick={onClose}>
          <span>终章 · 全书回顾</span><span className="side-top-link-en">Finale</span>
        </Link>

        <nav className="side-practice-links" aria-label="独立试卷">
          {[
            ['/exam','期中风格专项卷'],
            ['/finale/exam/A','期末模拟试卷 A'],
            ['/finale/exam/B','期末模拟试卷 B'],
          ].map(([path,label])=>(
            <Link key={path} to={path} onClick={onClose}
              className={'side-utility-link'+(location.pathname===path?' is-active':'')}
              aria-current={location.pathname===path?'page':undefined}>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {completedChapters.map((chapter) => {
          const expanded = activeChapterId === chapter.id;
          const basePath = getChapterBasePath(chapter.id);
          const utility = getChapterUtilityPaths(chapter.id);
          return (
            <div
              key={chapter.id}
              className={`side-chapter${expanded ? ' side-chapter--open' : ''}`}
            >
              <div className="side-chapter-head">
                <span className="side-chapter-no">{chapter.label}</span>
                <Link to={basePath} className="side-chapter-title" onClick={onClose}>
                  {chapter.title}
                </Link>
                <span className="side-chapter-status">已完整</span>
              </div>
              <div className="side-chapter-en">{chapter.english}</div>
              {expanded ? (
                <>
                  <ol className="side-sections">
                    <li>
                      <Link
                        to={`${basePath}#opener`}
                        className={anchorClass('opener', chapter.id)}
                        aria-current={onReading && activeAnchor === 'opener' ? 'location' : undefined}
                        onClick={(event) => handleAnchorClick(event, 'opener', chapter.id)}
                      >
                        <span className="side-link-no">00</span>
                        <span className="side-link-text">本章导读</span>
                      </Link>
                    </li>
                    {chapter.sections.map((section) => (
                      <li key={section.id}>
                        <Link
                          to={`${basePath}#${section.anchor}`}
                          className={anchorClass(section.anchor, chapter.id)}
                          aria-current={
                            onReading && activeAnchor === section.anchor ? 'location' : undefined
                          }
                          onClick={(event) => handleAnchorClick(event, section.anchor, chapter.id)}
                        >
                          <span className="side-link-no">{section.number}</span>
                          <span className="side-link-text">{section.navTitle}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                  <div className="side-practice-links">
                    <Link
                      to={utility.practice}
                      className={`side-utility-link${location.pathname === utility.practice ? ' is-active' : ''}`}
                      onClick={onClose}
                    >
                      <span className="side-link-no">L1–L5</span>
                      <span>五层训练</span>
                    </Link>
                    <Link
                      to={utility.exam}
                      className={`side-utility-link${location.pathname === utility.exam ? ' is-active' : ''}`}
                      onClick={onClose}
                    >
                      <span className="side-link-no">100 分</span>
                      <span>{chapter.id === 1 ? '期中风格专项卷' : '综合测试'}</span>
                    </Link>
                  </div>
                </>
              ) : (
                <Link to={basePath} className="side-chapter-compact" onClick={onClose}>
                  <span>
                    {chapter.sections.length} 节 · {chapter.id === 1 ? 8 : chapter.id === 2 ? 9 : chapter.id === 5 ? 3 : 6} 个交互实验
                  </span>
                  <span>进入本章 →</span>
                </Link>
              )}
            </div>
          );
        })}

        {plannedChapters.length > 0 ? (
          <div className="side-chapters">
            <div className="side-chapters-label">后续章节 · 待编写</div>
            {plannedChapters.map((chapter) => (
              <Link
                key={chapter.id}
                to={`/chapter/${chapter.id}`}
                className={`side-future${location.pathname === `/chapter/${chapter.id}` ? ' is-active' : ''}`}
                onClick={onClose}
              >
                <span className="side-future-no">{chapter.label}</span>
                <span className="side-future-text">
                  <span className="side-future-title">{chapter.title}</span>
                  <span className="side-future-en">{chapter.english}</span>
                </span>
                <span className="side-future-state">待写</span>
              </Link>
            ))}
          </div>
        ) : null}

        <Link
          to="/guide"
          className={`side-guide-link${location.pathname === '/guide' ? ' is-active' : ''}`}
          onClick={onClose}
        >
          <span className="side-guide-kicker">Start here</span>
          <span className="side-guide-title">学习指南 · 一个月路线</span>
          <span className="side-guide-desc">命题风格、每日安排、五层训练怎么用</span>
        </Link>
      </div>

      <div className="sidebar-foot">
        <div className="side-progress">
          <div className="side-progress-head">
            <span>本章阅读进度</span>
            <span className="side-progress-value">{percent}%</span>
          </div>
          <div
            className="side-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label="本章阅读进度"
          >
            <span style={{ width: `${percent}%` }} />
          </div>
        </div>
        <div className="side-foot-links">
          <Link to="/guide" onClick={onClose}>
            学习指南
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/guide#exam-style" onClick={onClose}>
            命题风格
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/contents" onClick={onClose}>
            全书目录
          </Link>
        </div>
      </div>
    </aside>
  );
}
