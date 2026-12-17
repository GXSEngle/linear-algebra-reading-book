import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Layers } from 'lucide-react';
import { getChapter } from '@/content/book';
import { LAYER_META, type Layer } from '@/components/quiz/types';

interface StudyProps {
  chapter: 4 | 5;
  introduction: string;
  children: ReactNode;
  count: number;
  minutes?: number;
}

export function ChapterStudy({chapter, introduction, children, count, minutes}: StudyProps) {
  const book = getChapter(chapter)!;
  const title = minutes ? '综合测试' : '五层训练';
  const path = '/chapter/' + chapter;
  useEffect(() => {
    document.title = book.label + title + '｜线性代数：结构、计算与直觉';
  }, [book, title]);
  return <div className={minutes ? 'standard-page exam-page' : 'standard-page practice-page'}>
    <div className="page-inner">
      <div className="page-topline">
        <Link className="page-topline-link" to={path}>{book.label} · {book.title}</Link>
        <span aria-hidden="true">/</span>{title}
      </div>
      <header className={minutes ? 'exam-hero' : 'training-hero'}>
        <span className="page-kicker">{minutes ? 'Chapter test · Chapter 0' + chapter : 'Practice · L1–L5'}</span>
        <h1 className={minutes ? 'exam-title' : 'training-title'}>{book.label} · {title}</h1>
        <p className={minutes ? 'exam-lede' : 'training-lede'}>{introduction}</p>
        {minutes ? <div className="exam-meta-bar">
          <span><Clock3 size={15}/> 建议 {minutes} 分钟</span><span>满分 100 分</span>
          <span>{count} 题 · 每题 {100/count} 分</span><span>{chapter===4?'自主计时 · 逐题提交':'限时作答 · 交卷后判分'}</span>
        </div> : <div className="training-meta">
          <span><Layers size={14}/> L1–L5 五层 · {count} 题</span>
          <span>提交后查看解析</span>
          <Link className="training-meta-link" to={path+'/exam'}>去做 100 分综合测试 <ArrowRight size={14}/></Link>
        </div>}
      </header>
      {children}
      <div className={minutes?'exam-after':'training-footer'}>
        <Link className="btn btn--ghost" to={path}>回到{book.label}正文</Link>
        <Link className="btn btn--primary btn--large" to={path+(minutes?'/practice':'/exam')}>
          {minutes?'回到五层训练':'进入综合测试'} <ArrowRight size={16}/>
        </Link>
      </div>
    </div>
  </div>;
}

export function PracticeLevels({groups, strategies, render}: {
  groups: number[][];
  strategies: string[];
  render: (index:number, number:number, total:number, layer:Layer)=>ReactNode;
}) {
  return <div className="practice-content">{groups.map((group,i)=>{
    const layer = ('L'+(i+1)) as Layer;
    return <section className="practice-layer" id={'practice-'+layer.toLowerCase()} key={layer}>
      <div className="practice-layer-head">
        <div className="practice-layer-main">
          <span className="practice-layer-code">{layer}</span>
          <div><h2>{LAYER_META[layer].label}</h2><p>{strategies[i]}</p></div>
        </div>
        <div className="practice-layer-meta">{group.length} 题</div>
      </div>
      <div className="quiz-list">{group.map((index,j)=>render(index,j+1,group.length,layer))}</div>
    </section>;
  })}</div>;
}
