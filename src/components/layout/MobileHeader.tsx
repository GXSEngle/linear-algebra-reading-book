import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';

interface MobileHeaderProps {
  open: boolean;
  onOpen: () => void;
  progress: number;
}

const PAGE_LABELS: Record<string, string> = {
  '/contents': '全书目录',
  '/guide': '学习指南',
  '/practice': '五层训练',
  '/exam': '期中风格专项卷',
  '/chapter/2': '第二章 · 矩阵',
  '/chapter/2/practice': '第二章 · 五层训练',
  '/chapter/2/exam': '第二章 · 综合测试',
  '/chapter/4/practice': '第四章 · 五层训练',
  '/chapter/4/exam': '第四章 · 综合测试',
  '/chapter/3': '第三章 · 向量空间',
  '/chapter/3/practice': '第三章 · 五层训练',
  '/chapter/3/exam': '第三章 · 综合测试',
  '/chapter/4': '第四章 · 线性方程组',
  '/finale/exam/A': '期末模拟试卷 A',
  '/finale/exam/B': '期末模拟试卷 B',
  '/finale': '终章 · 全书回顾',
  '/chapter/5/practice': '第五章 · 五层训练',
  '/chapter/5/exam': '第五章 · 综合测试',
  '/chapter/5': '第五章 · 相似矩阵与二次型',
};

export function MobileHeader({ open, onOpen, progress }: MobileHeaderProps) {
  const location = useLocation();
  const onReading =
    location.pathname === '/' ||
    location.pathname === '/chapter/1' ||
    location.pathname === '/chapter/2' ||
    location.pathname === '/chapter/3' || location.pathname === '/chapter/4' || location.pathname === '/chapter/5';
  const readingLabel =
    location.pathname === '/chapter/5' ? PAGE_LABELS['/chapter/5'] : location.pathname === '/chapter/4' ? '第四章 · 线性方程组' : location.pathname === '/chapter/3'
      ? '第三章 · 向量空间'
      : location.pathname === '/chapter/2'
        ? '第二章 · 矩阵'
        : '第一章 · 行列式';
  const label = onReading ? readingLabel : PAGE_LABELS[location.pathname] ?? '线性代数';
  const percent = Math.round(progress * 100);

  return (
    <header className="mobile-header">
      <button type="button" className="mobile-menu-btn" onClick={onOpen} aria-label="打开全书目录" aria-expanded={open} aria-controls="book-navigation">
        <Menu size={22} />
      </button>
      <Link to="/" className="mobile-brand" aria-label="线性代数 · 返回第一章">
        <span className="mobile-brand-title">线性代数</span>
        <span className="mobile-brand-sub">结构、计算与直觉</span>
      </Link>
      <div className="mobile-header-right">
        <span className="mobile-page-label">{label}</span>
        {onReading ? <span className="mobile-progress-num">{percent}%</span> : null}
      </div>
      {onReading ? (
        <div className="mobile-progress-track" aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
        </div>
      ) : null}
    </header>
  );
}
