import { ChapterStudy, PracticeLevels } from '@/pages/ChapterStudy';
import { QuestionView } from '@/components/quiz/QuestionView';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { q, parseMatrix, gradeBasis, gradeGeneral, satisfies } from '@/lib/systems';
export type Task={topic:number; level:'基础'|'提高'|'综合'; prompt:string; answer:string; hint:string; explanation:string; type?:'basis'|'general'|'vector'|'proof'; matrix?:string; options?:string[]};
export const tasks:Task[]=[
{topic:1,level:'基础',prompt:'2x−y=3，x+4y=5 的增广矩阵有多少列？',answer:'3',hint:'两列系数，加一列常数。',explanation:'未知数有2个，增广矩阵为2×3。'},
{topic:1,level:'基础',prompt:'求 x+y=3，x−y=1 的解 (x,y)。',type:'vector',matrix:'1,1,3;1,-1,1',answer:'2,1',hint:'两式相加。',explanation:'2x=4，x=2；回代 y=1。'},
{topic:1,level:'提高',prompt:'求 x+y+z=2，2x−y+z=1，x+2y−z=3 的解。',type:'vector',matrix:'1,1,1,2;2,-1,1,1;1,2,-1,3',answer:'1,1,0',hint:'第二行减第一行的2倍，第三行减第一行。',explanation:'得到 −3y−z=−3，y−2z=1。解得 z=0，y=1，x=1。'},
{topic:1,level:'提高',prompt:'某3×4系数矩阵秩为3，增广矩阵秩为3。解的类型？',options:['无解','唯一解','无穷多解'],answer:'2',hint:'比较秩与未知数个数4。',explanation:'相容且有4−3=1个自由变量。'},
{topic:2,level:'基础',prompt:'5个未知数的齐次组，r(A)=2。解空间维数为多少？',answer:'3',hint:'维数等于 n−r(A)。',explanation:'5−2=3；基础解系包含3个向量。'},
{topic:2,level:'基础',prompt:'齐次组无解。这句话是否正确？',options:['正确','错误'],answer:'1',hint:'把零向量代入。',explanation:'零向量始终是解；不要混淆无解与只有零解。'},
{topic:2,level:'提高',prompt:'求 x+2y−z=0 的一组基础解系。每行一个向量。',type:'basis',matrix:'1,2,-1,0',answer:'-2,1,0;1,0,1',hint:'自由变量 y、z 分别取(1,0)、(0,1)。',explanation:'x=−2y+z；两方向(−2,1,0)、(1,0,1)无关并张成全部解。'},
{topic:2,level:'综合',prompt:'证明：齐次解向量的线性组合仍为解。',type:'proof',answer:'',hint:'用矩阵乘法的分配律。',explanation:'若 Au=Av=0，则 A(αu+βv)=αAu+βAv=0。自查：任意实数系数；向量同维；闭合性。'},
{topic:3,level:'基础',prompt:'非齐次组 Ax=b，b≠0，有解。解集是否为向量子空间？',options:['是','否'],answer:'1',hint:'检查零向量。',explanation:'A0=0≠b，解集不含零向量。'},
{topic:3,level:'提高',prompt:'求 x+2y=3 的完整通解。首行写特解，后续行写齐次基础解系。',type:'general',matrix:'1,2,3',answer:'3,0;-2,1',hint:'先令 y=0 求特解，再解 x+2y=0。',explanation:'p=(3,0)，ξ=(−2,1)，x=p+tξ；任何等价特解和方向均可。'},
{topic:3,level:'提高',prompt:'若 Au=Av=b，则 A(2u−v) 等于几倍 b？',answer:'1',hint:'展开 A(2u−v)。',explanation:'2Au−Av=2b−b=b。系数和为1的仿射组合仍是非齐次解。'},
{topic:3,level:'综合',prompt:'r(A)=2，A有4列且 Ax=b 相容，给定3个解 p,u,v。仅凭这点，p+s(u−p)+t(v−p) 一定是完整通解吗？',options:['一定','不一定'],answer:'1',hint:'两个差向量是否必然无关？',explanation:'差向量都在核中，但可能相关甚至为零。必须再验证两者独立，才能生成二维齐次解空间。'},
{topic:4,level:'基础',prompt:'单部门直接消耗系数为1/4，最终需求为6，所需总产出为多少？',answer:'8',hint:'x=(1/4)x+6。',explanation:'(3/4)x=6，x=8；其中2用于内部消耗。'},
{topic:4,level:'基础',prompt:'投入产出方程 x=Cx+d 中，d 表示什么？',options:['总产出','最终需求','内部消耗'],answer:'1',hint:'总产出去掉中间投入后剩余的部分。',explanation:'Cx是内部需求，d是最终需求。'},
{topic:4,level:'提高',prompt:'C=diag(1/2,1/4)，d=(3,6)ᵀ。求总产出。',type:'vector',matrix:'1/2,0,3;0,3/4,6',answer:'6,8',hint:'解 (I−C)x=d。',explanation:'x₁/2=3，3x₂/4=6，故 x=(6,8)ᵀ。'},
{topic:4,level:'综合',prompt:'只要 I−C 可逆，任意非负需求对应的总产出都一定非负吗？',options:['一定','不一定'],answer:'1',hint:'考虑单部门 C=(2)。',explanation:'C=(2)、d=(1) 时 x=−1。代数可解不等于经济可行，还需非负性等模型条件。'},
{topic:5,level:'基础',prompt:'逆矩阵法直接适用于哪种系数矩阵？',options:['任意矩形矩阵','可逆方阵','任意奇异方阵'],answer:'1',hint:'A⁻¹存在的条件。',explanation:'A须为可逆方阵；高斯消元适用范围更广。'},
{topic:5,level:'提高',prompt:'x+y=2，λ(λ−1)y=λ。无解时 λ 等于多少？',answer:'1',hint:'分别检查主元因子为零的两个值。',explanation:'λ=1时第二式为0=1；λ=0时为0=0，有无穷多解。'},
{topic:5,level:'提高',prompt:'上题 λ=3/2 时的 y 是多少？',answer:'2',hint:'此时允许除以 λ(λ−1)。',explanation:'y=1/(λ−1)=2。'},
{topic:5,level:'综合',prompt:'A有3列且r(A)=2，b在列空间中。通解需要几个独立的方向参数？',answer:'1',hint:'先用列空间判断相容，再用秩求自由度。',explanation:'b可由列向量线性表示，所以相容；3−2=1个自由参数。'},
];
export function checkTask(task:Task,raw:string){try{if(task.type==='proof')return false;if(task.type==='basis')return gradeBasis(parseMatrix(task.matrix!),raw.trim()==='[]'?[]:parseMatrix(raw));if(task.type==='general'){const v=parseMatrix(raw);return gradeGeneral(parseMatrix(task.matrix!),v[0],v.slice(1));}if(task.type==='vector'){const v=parseMatrix(raw);return v.length===1&&satisfies(parseMatrix(task.matrix!),v[0]);}return q(raw).sub(q(task.answer)).zero;}catch{return false;}}
export function TaskView({task,index,onGrade,exam=false}:{task:Task;index:number;onGrade?:(score:boolean)=>void;exam?:boolean}){const [raw,setRaw]=useState(''),[done,setDone]=useState(false),[correct,setCorrect]=useState(false),[hint,setHint]=useState(false);return <section className={exam?"ch4-question te-question":"ch4-question"}><p><strong>{index+1}. {task.prompt}</strong> <small>〔{task.level}〕</small></p>{task.options?task.options.map((o,i)=><label key={o}><input type="radio" name={`q${index}`} checked={raw===String(i)} onChange={()=>{setRaw(String(i));setDone(false);onGrade?.(false);}}/>{o}</label>):<textarea aria-label={`第${index+1}题答案`} value={raw} onChange={e=>{setRaw(e.target.value);setDone(false);onGrade?.(false);}}/>}<div className="sys-actions"><button onClick={()=>{setDone(true);const c=checkTask(task,raw);setCorrect(c);if(task.type!=='proof')onGrade?.(c);}}>提交{task.type==='proof'?'并自查':''}</button><button onClick={()=>{setRaw('');setDone(false);setHint(false);onGrade?.(false);}}>重新作答</button>{!exam&&<button onClick={()=>setHint(!hint)}>查看提示</button>}</div>{hint&&<p>{task.hint}</p>}{done&&<div aria-live="polite"><p>{task.type==='proof'?'本题不自动评分。请对照证明自查。':correct?'回答正确。':'尚未正确，请检查维数、条件或计算。'}</p><details><summary>关键步骤解析</summary><p>{task.explanation}</p></details><Link to={`/chapter/4#sec-4-${task.topic}`}>复习 §4.{task.topic}</Link></div>}</section>;}
export function SectionTasks({topic}:{topic:number}){return <><h3>停下来，自己试一试</h3><p>向量用逗号分量；多个向量分行。通解输入“特解 + 一组独立方向”，首行为特解；支持等价分数和不同基。零维基础解系填 []。</p>{tasks.filter(t=>t.topic===topic).map((t,i)=><TaskView key={i} task={t} index={(topic-1)*4+i}/>)}</>;}
export function Chapter4Practice(){
  return <ChapterStudy chapter={4} count={tasks.length}
    introduction="从判定解的类型开始，练习消元、基础解系、通解与投入产出模型。五层按解题方法重排随堂题。">
    <div className="exam-paper-instructions">向量用逗号分量，多个向量分行。通解首行写特解，后续各行写齐次基础解系。</div>
    <PracticeLevels groups={[[0,5,8,13],[1,4,12,16],[3,10,14,18],[2,6,9,17],[7,11,15,19]]}
      strategies={['辨清增广列、零解与最终需求。','由方程和维数完成直接计算。','用秩、线性组合与平衡方程判断。','独立写出消元过程与参数分支。','用反例、证明与维数检查结论的条件。']}
      render={(index,number,total,layer)=>{
        const t=tasks[index];
        const base={id:'four-practice-'+index,layer,prompt:t.prompt,explanation:t.explanation};
        if(t.type) return <div className="question-view" key={index}>
          <TaskView task={t} index={number-1}/>
        </div>;
        return <QuestionView key={index} number={number} total={total} question={t.options?
          {...base,type:'single',options:t.options,correct:Number(t.answer)}:
          {...base,type:'numeric',answer:Number(t.answer)}}/>;
      }}/>
  </ChapterStudy>;
}
// 10 × 10 points: four basic, four intermediate, two advanced.
export const examTasks:Task[]=[
{topic:1,level:'基础',prompt:'判断：对增广矩阵交换两列后，可以直接按原未知数顺序读取同一个解集。',options:['正确','错误'],answer:'1',hint:'列对应未知数。',explanation:'交换系数列会交换未知数角色；必须记录变量变换，不能直接读原变量。'},
{topic:2,level:'基础',prompt:'A为4×6矩阵且r(A)=4，Ax=0的基础解系包含几个向量？',answer:'2',hint:'未知数看列数。',explanation:'n−r=6−4=2。'},
{topic:1,level:'基础',prompt:'r(A)=2，r(A,b)=3，未知数有4个。解的类型？',options:['无解','唯一解','无穷多解'],answer:'0',hint:'先检查是否相容。',explanation:'两秩不同，存在矛盾行，与未知数多于秩无关。'},
{topic:4,level:'基础',prompt:'单部门消耗系数1/3，最终需求10，总产出为多少？',answer:'15',hint:'先写平衡方程。',explanation:'x=x/3+10，得x=15。'},
{topic:1,level:'提高',prompt:'高斯消元求 x+y+z=2，2x−y+z=1，x+2y−z=5 的解。输入一个向量。',type:'vector',matrix:'1,1,1,2;2,-1,1,1;1,2,-1,5',answer:'11/7,9/7,-6/7',hint:'消去第二、三行首列。',explanation:'消元得−3y−z=−3，y−2z=3；z=−6/7，y=9/7，x=11/7。'},
{topic:2,level:'提高',prompt:'求 x−y+2z=0 的一组基础解系。每行一个向量。',type:'basis',matrix:'1,-1,2,0',answer:'1,1,0;-2,0,1',hint:'令y、z自由。',explanation:'x=y−2z，分别打开y和z得到(1,1,0)、(−2,0,1)。'},
{topic:3,level:'提高',prompt:'求 x−y+2z=4，2x−2y+4z=8 的完整通解。首行为特解，其余行为齐次基础解系。',type:'general',matrix:'1,-1,2,4;2,-2,4,8',answer:'4,0,0;1,1,0;-2,0,1',hint:'第二行重复第一行。',explanation:'p=(4,0,0)，方向可选(1,1,0)、(−2,0,1)。共有两个自由参数。'},
{topic:5,level:'提高',prompt:'x+y=1，(μ−2)(μ+1)y=μ−2。无解时 μ 等于多少？',answer:'-1',hint:'检查μ=2与μ=−1，再考虑非特殊值。',explanation:'μ=−1得到0=−3，无解；μ=2有无穷多解；其他值唯一解，y=1/(μ+1)。'},
{topic:3,level:'综合',prompt:'A有4列、秩为2。p,u,v都是Ax=b的解，且u−p、v−p无关。p+s(u−p)+t(v−p)是否为完整通解？',options:['是','否'],answer:'0',hint:'差向量属于哪一个空间？维数多少？',explanation:'两个差向量均在ker A中，无关且数量等于4−2，构成基础解系，所以通解完整。'},
{topic:5,level:'综合',prompt:'a₁、a₂无关，a₃=a₁+2a₂。Ax=3a₁−a₂，A=(a₁,a₂,a₃)。输入完整通解，首行为特解。',type:'general',matrix:'1,0,1,3;0,1,2,-1',answer:'3,-1,0;-1,-2,1',hint:'比较a₁、a₂的系数。',explanation:'x₁+x₃=3，x₂+2x₃=−1，故p=(3,−1,0)，齐次方向(−1,−2,1)。'}
];
export function Chapter4Exam(){const [grades,setGrades]=useState<Record<number,boolean>>({}),[report,setReport]=useState(false),[attempt,setAttempt]=useState(0);return <ChapterStudy chapter={4} count={10} minutes={90}
    introduction="基础、提高、综合各占 40%、40%、20%。先在纸上写完整步骤，再逐题提交，最后查看各节诊断。">
    <div className="ch4-test te-shell"><div className="exam-scope-note"><p>输入约定：分数可写1/2或0.5；向量用逗号分量，多个向量分行。通解首行写特解，其余行写一组齐次基础解系；接受不同基与特解。</p></div><button className="te-btn te-btn--ghost" onClick={()=>{setAttempt(attempt+1);setGrades({});setReport(false);}}>重新测试</button><div key={attempt} className="te-part">{examTasks.map((t,i)=><TaskView key={i} task={t} index={i} exam onGrade={v=>{setGrades(g=>({...g,[i]:v}));setReport(false);}}/>)}</div><button className="te-btn te-btn--submit te-btn--large" onClick={()=>setReport(true)}>完成测试并查看诊断</button>{report&&<section className="te-summary" aria-live="polite"><h2>自动得分：{Object.values(grades).filter(Boolean).length*10} / 100</h2><p>未提交题按0分计；错误题的解析在各题下方。请在重做前解释每一步依据。</p>{[1,2,3,4,5].map(topic=>{const ids=examTasks.map((t,i)=>t.topic===topic?i:-1).filter(i=>i>=0);return <p key={topic}><Link to={`/chapter/4#sec-4-${topic}`}>§4.{topic} 复习</Link>：{ids.filter(i=>grades[i]).length}/{ids.length}题正确。{ids.some(i=>!grades[i])?'建议重做本节例题和随堂训练。':'可尝试脱离提示重新推导。'}</p>;})}</section>}</div></ChapterStudy>;}
