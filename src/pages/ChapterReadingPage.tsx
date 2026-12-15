import { useEffect, useRef } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { RightRail } from '@/components/layout/RightRail';
import { useReading } from '@/components/layout/ReadingContext';
import {
  getChapter,
  getChapterUtilityPaths,
} from '@/content/book';
import { getReadingConfig } from '@/content/reading';

interface ChapterReadingPageProps {
  chapterId: number;
}

export function ChapterReadingPage({ chapterId }: ChapterReadingPageProps) {
  const location = useLocation();
  const { activeAnchor, setActiveAnchor, setProgress } = useReading();
  const articleRef = useRef<HTMLElement>(null);
  const lastProgressRef = useRef(0);

  const chapter = getChapter(chapterId);
  const config = getReadingConfig(chapterId);
  const utility = getChapterUtilityPaths(chapterId);

  useEffect(() => {
    if (chapter) {
      document.title = `${chapter.label} · ${chapter.title}｜线性代数：结构、计算与直觉`;
    }
  }, [chapter]);

  useEffect(() => {
    setActiveAnchor('opener');
    setProgress(0);
    lastProgressRef.current = 0;
  }, [chapterId, setActiveAnchor, setProgress]);

  useEffect(() => {
    const hash = location.hash.replace(/^#/, '');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hash) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }, 70);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.hash, location.pathname, chapterId]);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return undefined;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const sections = Array.from(
        article.querySelectorAll<HTMLElement>('[data-reading-section]'),
      );
      if (sections.length === 0) return;

      const marker = window.scrollY + (window.innerWidth < 1024 ? 118 : 136);
      let current = sections[0].id;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      }
      setActiveAnchor(current);

      const articleTop = article.getBoundingClientRect().top + window.scrollY;
      const total = Math.max(1, article.scrollHeight - window.innerHeight * 0.35);
      const raw = (window.scrollY - articleTop) / total;
      const next = Math.min(1, Math.max(0, raw));
      if (Math.abs(next - lastProgressRef.current) > 0.003) {
        lastProgressRef.current = next;
        setProgress(next);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [setActiveAnchor, setProgress, chapterId]);

  if (!chapter || !config) {
    return <Navigate to="/" replace />;
  }

  const Opener = config.opener;

  return (
    <div className="reading-shell">
      <div className="reading-progress-line" aria-hidden="true">
        <span style={{ transform: `scaleX(${Math.max(0.004, lastProgressRef.current)})` }} />
      </div>
      <div className="reading-grid">
        <article
          className="reading-article"
          ref={articleRef}
          aria-label={`${chapter.label} ${chapter.title}`}
          data-chapter={chapter.id}
        >
          <Opener />

          {chapter.sections.map((section) => {
            const Component = config.sections[section.id];
            if (!Component) return null;
            return (
              <section
                key={section.id}
                id={section.anchor}
                className="book-section"
                data-reading-section
                aria-labelledby={`${section.anchor}-title`}
              >
                <header className="section-header">
                  <div className="section-header-top">
                    <span className="section-no">§ {section.number}</span>
                    <span className="section-header-rule" aria-hidden="true" />
                    {section.english ? <span className="section-en">{section.english}</span> : null}
                  </div>
                  <h2 className="section-title" id={`${section.anchor}-title`}>
                    {section.title}
                  </h2>
                  <div className="section-meta">
                    <span>约 {section.readingMinutes} 分钟</span>
                    <span aria-hidden="true">·</span>
                    <span>{section.keyConcepts.slice(0, 3).join(' / ')}</span>
                  </div>
                </header>
                <div className="section-body">
                  <Component />
                </div>
              </section>
            );
          })}

          <footer className="chapter-end">
            <div className="chapter-end-topline">
              <span className="chapter-end-label">{chapter.label} · 完</span>
              <span className="chapter-end-rule" aria-hidden="true" />
              <span className="chapter-end-en">End of Chapter {String(chapter.id).padStart(2, '0')}</span>
            </div>
            <h2 className="chapter-end-title">{config.endTitle}</h2>
            <ul className="chapter-end-checks">
              {config.endChecks.map((check) => (
                <li key={check}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
            <p className="chapter-end-note">{config.endNote}</p>
            <div className="chapter-end-actions">
              <Link to={utility.practice} className="btn btn--primary btn--large">
                {config.practiceLabel}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to={utility.exam} className="btn btn--outline btn--large">
                {config.examLabel}
              </Link>
            </div>
            {config.next ? (
              <div className="chapter-end-next">
                <span className="chapter-end-next-label">{config.next.eyebrow}</span>
                <Link to={config.next.to} className="chapter-end-next-link">
                  {config.next.linkLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            ) : null}
            <div className="chapter-end-related">
              <Link to="/contents" className="text-link">
                返回全书目录
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/guide" className="text-link">
                学习指南
              </Link>
              {chapter.id === 1 ? (
                <>
                  <span aria-hidden="true">·</span>
                  <Link to="/chapter/2" className="text-link">
                    进入第二章：矩阵
                  </Link>
                </>
              ) : null}
              {chapter.id === 2 ? (
                <>
                  <span aria-hidden="true">·</span>
                  <Link to="/chapter/3" className="text-link">
                    进入第三章：向量空间
                  </Link>
                </>
              ) : null}
            </div>
          </footer>
        </article>

        <RightRail chapterId={chapterId} activeAnchor={activeAnchor} />
      </div>
    </div>
  );
}
