import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Eq } from '@/components/ui/Tex';
import { TimedExam, gradeField } from '@/components/exam/TimedExam';
import { makePaper } from './papers';
import { review, chapters, topicHref } from './review';
import './finale.css';

const guide=[
  ['求行列式','先查三角、重复行列或成比例结构；有许多零就展开，否则倍加消元。记录交换及倍乘的倍率。',1,3],
  ['求逆矩阵','先判可逆。块对角分块求逆；一般用 [A|I] 行消元。矩阵方程先提取左或右因子。',2,3],
  ['判断向量组相关性','向量按列拼矩阵，数主元。若题给另一组无关基，则直接研究坐标矩阵。',3,3],
  ['求方程组通解','比较两秩。有解再设自由参数，把特解与齐次方向分开写，最后代回。',4,3],
  ['求特征值或对角化','先解特征方程，再求核空间。数独立方向，按照同一顺序写 P 与 D，验证 AP=PD。',5,2],
  ['化二次型或判正定','先写对称矩阵。指定正交就用标准正交特征基；求惯性可配方；只判正定可查顺序主子式。',5,4],
] as const;
const checks=['行列式与展开','矩阵乘法、逆与秩','相关性与极大无关组','基础解系','两秩判定与非齐次通解','特征值和特征向量','对角化与正交化','二次型、惯性与正定','完成两套模拟试卷','复习模拟卷错题'];
function readChecks():string[]{try {const value=JSON.parse(localStorage.getItem('la-finale-checks')??'[]');return Array.isArray(value)?value:[];}catch{return [];}}

export function Finale(){
  const [search,setSearch]=useState(''),[chapter,setChapter]=useState(0),[mode,setMode]=useState('full'),[decision,setDecision]=useState(0);
  const [checked,setChecked]=useState(readChecks);
  const items=review.filter(([c,,name,core,formula,example,pitfall])=>(!chapter||chapter===c)&&[name,core,formula,example,pitfall,chapters[c-1]].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  return <div className="reading-shell finale"><article className="reading-article">
    <header className="chapter-opener"><div className="opener-topline"><span className="opener-chapter-no">终章</span><span className="opener-rule"/><span className="opener-en">Review &amp; Practice</span></div><h1 className="opener-title opener-title--long">从理解到掌握</h1><p className="opener-subtitle">线性代数全书回顾与期末实战</p></header>
    <nav aria-label="终章目录" className="sys-actions">{[['map','知识地图'],['review','大纲与公式'],['guide','题型决策'],['paper','期末模拟'],['check','考前自查']].map(([id,label])=><a key={id} className="text-link" href={`#${id}`}>{label}</a>)}</nav>
    <section id="map" className="book-section"><h2>全书知识地图</h2><ol>
      <li><Link to={topicHref(1,5)}>行列式</Link> → <Link to={topicHref(2,3)}>方阵的可逆性</Link> → 每个右端项都对应唯一解。</li>
      <li><Link to={topicHref(2,5)}>初等变换与矩阵秩</Link> → <Link to={topicHref(3,3)}>独立方向数</Link> → <Link to={topicHref(4,2)}>自由变量与基础解系</Link>。</li>
      <li><Link to={topicHref(3,2)}>列向量线性组合</Link> → <Link to={topicHref(4,3)}>目标向量是否在列空间</Link> → 相容时用特解平移核空间。</li>
      <li><Link to={topicHref(4,2)}>齐次非零解条件</Link> → <Link to={topicHref(5,1)}>特征空间</Link> → 足够独立方向时相似对角化。</li>
      <li><Link to={topicHref(5,2)}>实对称矩阵的正交对角化</Link> → <Link to={topicHref(5,3)}>二次型主轴</Link> → <Link to={topicHref(5,4)}>惯性与正定</Link>。</li>
    </ol></section>
    <section id="review" className="book-section"><h2>复习大纲与公式速查</h2><p>完整模式可展开短例、步骤与易错点。快查模式直接列公式。覆盖按现有教材目录和网站内容整理，原书正文范围尚待比对。</p>
      <div className="sys-actions finale-controls"><label>搜索知识点<input type="search" value={search} onChange={e=>setSearch(e.target.value)} /></label><label>章节<select value={chapter} onChange={e=>setChapter(Number(e.target.value))}><option value="0">全书</option>{chapters.map((c,i)=><option key={c} value={i+1}>{c}</option>)}</select></label><label>阅读模式<select value={mode} onChange={e=>setMode(e.target.value)}><option value="full">完整复习</option><option value="quick">公式快查</option><option value="errors">易错检查</option></select></label></div>
      <p aria-live="polite">{items.length} 项</p>
      {items.map(([c,s,name,core,formula,example,pitfall])=>mode==='full'?<details className="finale-entry" key={name}><summary>{name}</summary><p>{core}</p><Eq>{formula}</Eq><p>短例　{example}</p><p>易错　{pitfall}</p><Link to={topicHref(c,s)}>详读 §{c}.{s}</Link></details>:
      <div className="finale-entry" key={name}><Link to={topicHref(c,s)}>{name}</Link>{mode==='quick'?<Eq>{formula}</Eq>:<p>{pitfall} {core}</p>}</div>)}
    </section>
    <section id="guide" className="book-section"><h2>题型决策</h2><label>题目要求什么？<select value={decision} onChange={e=>setDecision(Number(e.target.value))}>{guide.map(([label],i)=><option value={i} key={label}>{label}</option>)}</select></label><p>{guide[decision][1]}</p><Link to={topicHref(guide[decision][2],guide[decision][3])}>进入对应例题</Link></section>
    <section id="paper" className="book-section"><h2>期末试卷与模拟</h2><p>四张资料照片可核对到填空9题、选择7题、计算6题，覆盖五章。填空含两个结构化求逆题，选择重在条件辨析，计算要求余子式组合、矩阵方程、两类向量组计算、非齐次通解与三元二次型正交化。卷面可见参数题，未见独立证明题。</p><p>照片未标出时长、分值及官方给分细则。两套练习都采用120分钟、100分（27／21／52）的自定设置。A 用于首次完整诊断，B 用于复习后的独立检查。</p>
    <div className="sys-actions">{['A','B'].map(v=><Link className="btn btn--outline" key={v} to={`/finale/exam/${v}`}>期末模拟试卷 {v}</Link>)}</div></section>
    <section id="check" className="book-section"><h2>考前最后检查</h2><ul className="finale-checks">{checks.map(item=><li key={item}><label><input type="checkbox" checked={checked.includes(item)} onChange={e=>{const next=e.target.checked?[...checked,item]:checked.filter(x=>x!==item);setChecked(next);try{localStorage.setItem('la-finale-checks',JSON.stringify(next));}catch{/* storage unavailable */}}}/>{item}</label></li>)}</ul><p>从方程约束到空间结构，再到选择坐标，五章共享同一套线性语言。答题前先辨认对象与条件，再选计算方法。</p></section>
  </article></div>;
}

export function FinalPaper(){
  const {version}=useParams();
  const paper=useMemo(()=>makePaper(version==='B'?'B':'A'),[version]);
  const [mode,setMode]=useState('exam');
  const [questionIndex,setQuestionIndex]=useState(0);
  const [answer,setAnswer]=useState('');
  const [pick,setPick]=useState(-1);
  const [feedback,setFeedback]=useState('');
  const questions=paper.parts.flatMap(p=>p.questions);
  const question=questions[questionIndex];
  if(version!=='A'&&version!=='B') return <Link to="/finale#paper">返回模拟试卷</Link>;
  const reset=()=>{setAnswer('');setPick(-1);setFeedback('');};
  function check(){
    if(question.type==='choice') {setFeedback(pick===question.correct?'正确':'请对照解析复习');return;}
    const field=question.fields[0];
    if(!field){setFeedback('请对照参考步骤与评分标准自评。');return;}
    const value=field.kind==='matrix'?answer.trim().split(/[\n;；]+/).map(r=>r.trim().split(/[,，\s]+/).map(x=>{const [a,b]=x.split('/');return x?Number(a)/(b===undefined?1:Number(b)):NaN;})):answer;
    setFeedback(gradeField(field,value,Boolean(answer.trim())).allCorrect?'正确':'请检查结果、矩阵尺寸或输入格式');
  }
  return <div className="finale standard-page exam-page"><div className="page-inner"><header className="exam-hero"><h1 className="exam-title">{paper.title}</h1><p>{paper.subtitle}</p></header><nav className="finale-paper-nav no-print"><Link to="/finale#paper">返回终章</Link><button className="btn btn--outline" disabled={mode==='exam'} onClick={()=>setMode('exam')}>考试模式</button><button className="btn btn--outline" disabled={mode==='practice'} onClick={()=>setMode('practice')}>练习模式</button></nav>
  {mode==='exam'?<TimedExam key={version} data={paper} storageKey={`linear-final-v1-${version}`} />:
    <article className="reading-shell reading-article"><h2>单题练习</h2>
      <label>选择题号<select value={questionIndex} onChange={e=>{setQuestionIndex(+e.target.value);reset();}}>{questions.map((q,i)=><option key={q.id} value={i}>{q.id.startsWith('f')?'填空':q.id.startsWith('s')?'选择':'计算'} {q.id.slice(1)} · {q.topic}</option>)}</select></label>
      <div>{question.prompt}</div>
      {question.type==='choice'?question.options.map((o,i)=><label className="practice-option" key={i}><input type="radio" name="final-practice" checked={pick===i} onChange={()=>{setPick(i);setFeedback('');}}/>{o}</label>):
      <label>你的答案（矩阵可按行分隔，列用逗号）<textarea value={answer} onChange={e=>{setAnswer(e.target.value);setFeedback('');}}/></label>}
      <div className="sys-actions"><button onClick={check}>提交</button><button onClick={reset}>重新作答</button></div><p aria-live="polite">{feedback}</p>
      <details key={question.id+'hint'}><summary>提示与复习</summary><p>{question.topic}。先识别题型，再根据终章方法选择公式。</p><Link to="/finale#guide">题型决策</Link></details>
      <details key={question.id+'solution'}><summary>答案与步骤</summary>{question.type==='choice'?<p>答案 {String.fromCharCode(65+question.correct)}。{question.explanation}</p>:question.type==='fill'?<><p>{question.explanation}</p><p>{question.fields.map(f=>'answer' in f?JSON.stringify(f.answer):'').join('、')}</p></>:<><div>{question.answer}</div><p>{question.steps}</p>{question.type==='comprehensive'&&<ul>{question.rubric.map(r=><li key={r}>{r}</li>)}</ul>}</>}</details>
    </article>}</div></div>;
}
