import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3 } from 'lucide-react';
import {
  getChapter,
  getChapterBasePath,
  getChapterOpening,
  getChapterUtilityPaths,
} from '@/content/book';
import { M } from '@/components/ui/Tex';

interface RightRailProps {
  chapterId: number;
  activeAnchor: string;
}

interface OutlineItem {
  id: string;
  text: string;
}

export function RightRail({ chapterId, activeAnchor }: RightRailProps) {
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const chapter = getChapter(chapterId);
  const opening = getChapterOpening(chapterId);
  const sections = chapter?.sections ?? [];
  const basePath = getChapterBasePath(chapterId);
  const utility = getChapterUtilityPaths(chapterId);
  const isOpener = activeAnchor === 'opener';
  const section = sections.find((item) => item.anchor === activeAnchor);
  const sectionIndex = sections.findIndex((item) => item.anchor === activeAnchor);

  useEffect(() => {
    const root = document.getElementById(activeAnchor);
    if (!root) {
      setOutline([]);
      return;
    }
    const headings = Array.from(root.querySelectorAll('h3')).filter((heading) => {
      if (heading.closest('.quiz-block')) return false;
      if (heading.closest('.lab-frame')) return false;
      if (heading.closest('.example-block')) return false;
      return Boolean(heading.textContent?.trim());
    });
    const items = headings.map((heading, index) => {
      if (!heading.id) heading.id = `${activeAnchor}-outline-${index}`;
      return { id: heading.id, text: heading.textContent?.trim() ?? '' };
    });
    setOutline(items);
  }, [activeAnchor, chapterId]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `${basePath}#${id}`);
  };

  if (!chapter || !opening) return null;

  const next = sectionIndex >= 0 ? sections[sectionIndex + 1] : sections[0];
  const prev = sectionIndex > 0 ? sections[sectionIndex - 1] : null;
  const examLabel = chapterId === 1 ? '期中风格专项卷' : `${chapter.label}综合测试`;

  return (
    <aside className="right-rail" aria-label="本页导航与要点">
      <div className="rail-sticky">
        {isOpener ? (
          <>
            <div className="rail-kicker">Chapter {String(chapterId).padStart(2, '0')}</div>
            <div className="rail-section-title">本章路线</div>
            <ol className="rail-route">
              {sections.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`${basePath}#${item.anchor}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollTo(item.anchor);
                    }}
                  >
                    <span className="rail-route-no">{item.number}</span>
                    <span>{item.navTitle}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="rail-block">
              <div className="rail-block-title">怎么读这一章</div>
              <ul className="rail-tips">
                <li>先读问题与图示，允许自己“猜”结论。</li>
                <li>每个定义出现前，先问：它为了解决什么麻烦？</li>
                <li>合上页面，独立重做每节的例题与随堂检验。</li>
              </ul>
            </div>
            <div className="rail-block">
              <div className="rail-block-title">本章关键词</div>
              <div className="rail-concepts">
                {opening.keyConcepts.map((concept) => (
                  <span key={concept}>{concept}</span>
                ))}
              </div>
            </div>
            {sections[0] ? (
              <Link
                to={`${basePath}#${sections[0].anchor}`}
                className="rail-next"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(sections[0].anchor);
                }}
              >
                <span>
                  <span className="rail-next-label">从第一节开始</span>
                  <span className="rail-next-title">{sections[0].navTitle}</span>
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : null}
          </>
        ) : section ? (
          <>
            <div className="rail-kicker">§ {section.number}</div>
            <div className="rail-section-title">{section.title}</div>
            <div className="rail-reading-time">
              <Clock3 size={13} aria-hidden="true" /> 约 {section.readingMinutes} 分钟
            </div>

            {outline.length > 0 ? (
              <div className="rail-block">
                <div className="rail-block-title">本页目录</div>
                <ul className="rail-outline">
                  {outline.map((item, index) => (
                    <li key={item.id}>
                      <button type="button" onClick={() => scrollTo(item.id)}>
                        <span className="rail-outline-no">{String(index + 1).padStart(2, '0')}</span>
                        <span>{item.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="rail-block">
              <div className="rail-block-title">关键概念</div>
              <div className="rail-concepts">
                {section.keyConcepts.map((concept) => (
                  <span key={concept}>{concept}</span>
                ))}
              </div>
            </div>

            {section.formulas.length > 0 ? (
              <div className="rail-block">
                <div className="rail-block-title">关键公式</div>
                <div className="rail-formulas">
                  {section.formulas.slice(0, 5).map((formula) => (
                    <div key={formula.label} className="rail-formula">
                      <span className="rail-formula-label">{formula.label}</span>
                      <div className="rail-formula-tex">
                        <M>{formula.tex}</M>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {section.examFocus ? (
              <div className="rail-exam">
                <div className="rail-exam-label">考试视角</div>
                <p>{section.examFocus}</p>
              </div>
            ) : null}

            <div className="rail-nav">
              {prev ? (
                <button
                  type="button"
                  className="rail-nav-link rail-nav-link--prev"
                  onClick={() => scrollTo(prev.anchor)}
                >
                  <span className="rail-nav-dir">上一节</span>
                  <span>{prev.number} {prev.navTitle}</span>
                </button>
              ) : null}
              {next ? (
                <button
                  type="button"
                  className="rail-nav-link rail-nav-link--next"
                  onClick={() => scrollTo(next.anchor)}
                >
                  <span className="rail-nav-dir">下一节</span>
                  <span>{next.number} {next.navTitle}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              ) : (
                <Link to={utility.exam} className="rail-nav-link rail-nav-link--next">
                  <span className="rail-nav-dir">合上这一章</span>
                  <span>{examLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
            <div className="rail-back">
              <Link
                to={`${basePath}#opener`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo('opener');
                }}
              >
                返回本章导读
              </Link>
            </div>
          </>
        ) : null}
      </div>
    </aside>
  );
}
