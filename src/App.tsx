import { Chapter4Practice, Chapter4Exam } from '@/content/ch4/questions';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MobileHeader } from '@/components/layout/MobileHeader';
import { ReadingProvider, useReading } from '@/components/layout/ReadingContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Chapter2ExamPage } from '@/pages/Chapter2ExamPage';
import { Chapter2PracticePage } from '@/pages/Chapter2PracticePage';
import { Chapter3ExamPage } from '@/pages/Chapter3ExamPage';
import { Chapter3PracticePage } from '@/pages/Chapter3PracticePage';
import { ChapterReadingPage } from '@/pages/ChapterReadingPage';
import { ContentsPage } from '@/pages/ContentsPage';
import { ExamPage } from '@/pages/ExamPage';
import { GuidePage } from '@/pages/GuidePage';
import { PlannedChapterPage } from '@/pages/PlannedChapterPage';
import { PracticePage } from '@/pages/PracticePage';

const loadFinale = () => import('@/content/finale/Finale');
const Finale = lazy(() => loadFinale().then(m => ({ default:m.Finale })));
const FinalPaper = lazy(() => loadFinale().then(m => ({ default:m.FinalPaper })));
const Chapter5Practice = lazy(() => import('@/content/ch5/Chapter').then(m => ({ default:m.Chapter5Practice })));
const Chapter5Exam = lazy(() => import('@/content/ch5/Chapter').then(m => ({ default:m.Chapter5Exam })));

function AppShell() {
  const location = useLocation();
  const { activeAnchor, progress } = useReading();
  const [mobileOpen, setMobileOpen] = useState(false);

  const onReading =
    location.pathname === '/' ||
    location.pathname === '/chapter/1' ||
    location.pathname === '/chapter/2' ||
    location.pathname === '/chapter/3' || location.pathname === '/chapter/4' || location.pathname === '/chapter/5';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!onReading && !location.hash) window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash, onReading]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        跳到正文
      </a>
      <Sidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeAnchor={activeAnchor}
        progress={progress}
      />
      <div
        className={`sidebar-backdrop${mobileOpen ? ' is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <MobileHeader open={mobileOpen} onOpen={() => setMobileOpen(true)} progress={progress} />
      <main id="main-content" className="app-main" tabIndex={-1}>
        <Suspense fallback={<p>正在打开页面…</p>}><Routes>
          <Route path="/" element={<ChapterReadingPage chapterId={1} />} />
          <Route path="/chapter/1" element={<ChapterReadingPage chapterId={1} />} />
          <Route path="/chapter/2" element={<ChapterReadingPage chapterId={2} />} />
          <Route path="/chapter/2/practice" element={<Chapter2PracticePage />} />
          <Route path="/chapter/2/exam" element={<Chapter2ExamPage />} />
          <Route path="/chapter/3" element={<ChapterReadingPage chapterId={3} />} />
          <Route path="/chapter/3/practice" element={<Chapter3PracticePage />} />
          <Route path="/chapter/3/exam" element={<Chapter3ExamPage />} />
          <Route path="/chapter/4" element={<ChapterReadingPage chapterId={4} />} />
          <Route path="/chapter/4/practice" element={<Chapter4Practice />} />
          <Route path="/chapter/4/exam" element={<Chapter4Exam />} />
          <Route path="/chapter/5" element={<ChapterReadingPage chapterId={5} />} />
          <Route path="/chapter/5/practice" element={<Chapter5Practice />} />
          <Route path="/chapter/5/exam" element={<Chapter5Exam />} />
          <Route path="/finale" element={<Finale />} />
          <Route path="/finale/exam/:version" element={<FinalPaper />} />
          <Route path="/chapter/:chapterId" element={<PlannedChapterPage />} />
          <Route path="/contents" element={<ContentsPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes></Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ReadingProvider>
      <AppShell />
    </ReadingProvider>
  );
}
