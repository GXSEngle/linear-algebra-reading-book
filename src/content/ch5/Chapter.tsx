import { ChapterStudy, PracticeLevels } from '@/pages/ChapterStudy';
import { QuestionView } from '@/components/quiz/QuestionView';
import { useState } from 'react';
import { parseMatrix, q } from '@/lib/systems';
import { validateDiagonalization } from './math';
import { Link } from 'react-router-dom';
import { BigQuestion, Example, Pitfall } from '@/components/textbook/Blocks';
import { Eq, M } from '@/components/ui/Tex';
import { EigenLab, QuadraticLab } from './Labs';
import { TimedExam } from '@/components/exam/TimedExam';
import type { ExamQuestion } from '@/components/exam/types';
import { OrthogonalLab } from '@/components/interactive/OrthogonalLab';
const T=String.raw;

const practice = [
  [['三角矩阵对角元是 3、−2、3。特征值的和是多少？',4,'按代数重数相加。'],['A的特征值为1、2、3，求 det(A²+I)。',100,'将三根分别代入 t²+1，乘积为2×5×10。'],['若 A 可逆且有特征值 −2，A⁻¹ 的对应特征值是多少？',-.5,'在 Av=−2v 两侧左乘 A⁻¹。']],
  [['三阶矩阵所有特征值都是2。若可对角化，矩阵的迹是多少？',6,'对角形为2I，原矩阵也等于2I。'],['A=diag(2,3)，A⁵ 的第二个对角元素是多少？',243,'分别计算对角元素的五次幂。'],['正交矩阵 Q 的行列式平方是多少？',1,'对 QᵀQ=I 取行列式。']],
  [['二次型 2x²+7xy−y² 的对称矩阵中 a₁₂ 是多少？',3.5,'交叉项由 a₁₂xy 和 a₂₁yx 共同贡献。'],['(x+2y)² 的秩是多少？',1,'代换 u=x+2y、v=y 后只有一项。'],['x²+4xy+5y² 完成 x 的配方后，剩余 y² 的系数是多少？',1,'减去 (x+2y)² 后余 y²。']],
  [['diag(3,−2,0,−7) 的负惯性指数？',2,'数负系数：−2、−7。'],['2x²+4xy+ay² 正定时参数 a 的严格下界？',2,'Δ₁=2，Δ₂=2a−4；要求 Δ₂>0。'],['diag(−1,−2) 的行列式是多少？',2,'行列式为正，但任意非零向量的型值都为负。']],
  [['A 的特征值为1、1、4，问 r(A−I) 在可对角化时是多少？',1,'λ=1 的特征空间维数必须为2。'],['若 A 实对称，且特征值为 −2、3、0，它的秩是多少？',2,'正交对角化后数非零对角元。'],['将 x²−6xy+9y² 化规范形，有几个正平方项？',1,'这是单个完全平方 (x−3y)²。']],
] satisfies [string,number,string][][];
function Drill({section}:{section:number}) {
  return <div><h3>随堂练习</h3>{practice[section].map(([prompt,answer,why])=><details key={prompt}><summary>{prompt}</summary><p>{why} 答案为 {answer}。</p></details>)}</div>;
}
function DiagonalCheck(){
  const [p,setP]=useState(''),[d,setD]=useState(''),[message,setMessage]=useState('');
  function verify(){
    try {
      const valid=validateDiagonalization(parseMatrix('2,1;0,3'),parseMatrix(p),d.trim().split(/[,，\s]+/).map(q));
      setMessage(valid?'正确：P 可逆且 AP=PD。':'请检查 P 是否有两列独立向量，以及 D 的顺序是否对应。');
    }catch{setMessage('请输入两行两列的 P，以及两个对角元素，支持整数、小数或分数。');}
  }
  return <form className="systems" onSubmit={e=>{e.preventDefault();verify();}}>
    <h3>验证你求得的特征基</h3>
    <p>A 的两行为 (2,1)、(0,3)。填写 P 的两行和 D 的对角元。允许交换对应的列与特征值，或将列乘任意非零常数。</p>
    <div className="exact-editor"><label>P 的两行（逗号分列）<textarea value={p} onChange={e=>{setP(e.target.value);setMessage('');}}/></label></div>
    <label>D 的对角元 <input value={d} onChange={e=>{setD(e.target.value);setMessage('');}}/></label>
    <div className="sys-actions"><button type="submit">验证 AP=PD</button></div>
    <p aria-live="polite">{message}</p>
  </form>;
}
const worked=(label:string,title:string,problem:string,body:React.ReactNode)=><Example label={label} title={title} problem={<p>{problem}</p>} solution={body}/>;
export function Opener(){return <header className="chapter-opener" id="opener" data-reading-section>
  <div className="opener-topline"><span className="opener-chapter-no">第五章</span><span className="opener-rule"/><span className="opener-en">Similarity &amp; Quadratic Forms</span></div>
  <h1 className="opener-title opener-title--long">相似矩阵与二次型</h1>
  <p className="opener-subtitle">换一组坐标，能不能把复杂的运算拆开？</p>
  <div className="opener-lead"><p className="lead">同一个变换可以有不同的矩阵，同一个二次型也可以有不同的表达式。先看哪些方向在变换中保持，再看沿哪些轴测量时交叉项会消失。</p>
  <p>本章沿用项目记录的教材目录，正文、例题和练习为原创，原书正文范围与页码尚待核对。先复习<Link to="/chapter/3#sec-3-4">基与坐标</Link>和<Link to="/chapter/4#sec-4-2">基础解系</Link>。</p></div></header>;}
export function S1(){return <>
<BigQuestion>推斜一本书时，有没有哪支箭头仍沿着原来的直线？</BigQuestion>
<p>把 (x,y) 变成 (x+y,y)，一般向量会偏转，但水平箭头不动。把方向保留写成代数条件，就得到 Av=λv，其中 v 必须非零。λ&lt;0 表示反向，λ=0 表示整支箭头被压成原点。</p>
<Eq>{T`Av=\lambda v\iff (A-\lambda I)v=0,\quad v\ne0`}</Eq>
<p>第四章告诉我们，方阵的齐次组有非零解等价于系数矩阵不可逆。于是先解 det(λI−A)=0，再求每个特征空间 ker(A−λI) 的基础解系。空间包含零向量，特征向量仅取其中的非零元素。</p>
{worked('例 5.1','二阶矩阵的两个特征方向','求 A 的特征空间，A 的两行为 (4,1)、(2,3)。',<><p>特征多项式 λ²−7λ+10=(λ−5)(λ−2)。λ=5 时 −x+y=0，取基 (1,1)ᵀ。λ=2 时 2x+y=0，取基 (1,−2)ᵀ。</p><p>验证 A(1,1)ᵀ=(5,5)ᵀ，A(1,−2)ᵀ=(2,−4)ᵀ。</p></>)}
{worked('例 5.2','三阶矩阵的重根','A 的三行为 (2,1,0)、(0,2,0)、(0,0,3)。',<p>三角矩阵直接从对角读出 2、2、3。λ=2 时 y=z=0，维数 1，而代数重数为 2。λ=3 时 y=0，继而 x=0，维数 1。总共只能找到两列独立特征向量。</p>)}
<p>代数重数是特征多项式中的根次数，几何重数是对应核的维数。不同特征值的特征向量线性无关：若最短的非平凡关系含多个方向，作用 A−λI 消掉其中一个方向，其余系数乘上非零差值，得到更短的非平凡关系，矛盾。</p>
<p>按代数重数在复数域计全部特征值，和为迹，积为行列式。若 Av=λv，则 p(A)v=p(λ)v。A 可逆时 λ≠0 且 A⁻¹v=λ⁻¹v。四分之一圈旋转的特征方程 λ²+1=0，没有实特征方向。</p>
<EigenLab/><Drill section={0}/></>;}
export function S2(){return <>
<BigQuestion>同一个变换在另一组基下，为什么会有另一张数表？</BigQuestion>
<p>把新基列向量放进可逆矩阵 P。新坐标 y 先变回旧坐标 Py，作用 A 后得到 APy，再左乘 P⁻¹ 换回新坐标。因此新矩阵 B=P⁻¹AP。相似具有自反、对称、传递性。</p>
<p>λI−B=P⁻¹(λI−A)P，取行列式即得相同的特征多项式，因此特征值、迹、行列式都相同。左右乘可逆阵也保持秩。反例：I 与含非零上三角元的二阶 Jordan 块都有特征值 1、1，后者却不可能相似于 I，因为 P⁻¹IP 恒等于 I。</p>
{worked('例 5.3','坐标变化与高次幂','A 的两行为 (2,1)、(0,3)。求新基及 Aᵏ。',<><p>λ=2 时取 p₁=(1,0)ᵀ，λ=3 时取 p₂=(1,1)ᵀ。旧向量 (3,2)ᵀ 的新坐标是 (1,2)ᵀ。旧坐标中变成 (8,6)ᵀ，新坐标中是 (2,6)ᵀ。</p><Eq>{T`P=\begin{bmatrix}1&1\\0&1\end{bmatrix},\quad D=\operatorname{diag}(2,3),\quad A^k=PD^kP^{-1}=\begin{bmatrix}2^k&3^k-2^k\\0&3^k\end{bmatrix}`}</Eq><p>取 k=1 恢复 A。乘方时相邻的 P⁻¹P 依次抵消。</p></>)}
<p>求齐各个特征空间的基，数独立方向是否达到 n；按列拼 P，按同序写 D，验证 AP=PD。可对角化的充要条件是有 n 个独立特征向量。重根并不妨碍对角化，例如 2I 的每个非零向量都是特征向量。</p>
<h3>实对称矩阵与正交基</h3><p>实对称 A 的复特征向量也满足 v*Av 为实数，故 λ=(v*Av)/(v*v) 为实数。若 Au=λu、Av=μv，则 uᵀAv=(Au)ᵀv，给出 (μ−λ)uᵀv=0。特征向量的正交补在 A 下保持不变，对限制在正交补的实对称变换重复此步骤，就能得到完整标准正交特征基。</p>
<p>同一重根空间中可用第三章的施密特方法：从新向量减去它在前面正交方向上的投影，再单位化。减去的量仍在同一个空间，张成范围不变。只对非零结果单位化。正交矩阵 Q 的列标准正交，QᵀQ=I，所以 Q⁻¹=Qᵀ。</p>
<OrthogonalLab experiment="5.2"/>
{worked('例 5.4','重根空间先正交再单位化','令 J 为三阶全1矩阵，正交对角化 A=I+J。',<p>沿 (1,1,1)ᵀ 有 Jv=3v，与它正交的平面上 Jv=0。取 (1,−1,0)ᵀ、(1,1,−2)ᵀ 为平面的正交基，分别除以 √2、√6，第三列取 (1,1,1)ᵀ/√3。此顺序 D=diag(1,1,4)，列两两正交且单位长，逐列验证 AQ=QD。</p>)}
<Pitfall>若实矩阵可被实正交矩阵化为实对角矩阵，则 A=QDQᵀ，必为实对称。一般相似对角化不要求 P 正交。</Pitfall><DiagonalCheck/><Drill section={1}/></>;}
export function S3(){return <>
<BigQuestion>斜着摆的椭圆，怎样用沿主轴的坐标描述？</BigQuestion>
<p>实二次型只有二次项。写 f=xᵀAx 时令 A 对称，每个平方项系数放在对角，交叉项系数平分到一对对称位置，因为展开有 aᵢⱼxᵢxⱼ 和 aⱼᵢxⱼxᵢ。对称表示唯一，型的秩就是该矩阵的秩。</p>
<Eq>{T`x=Py\Longrightarrow x^TAx=y^T(P^TAP)y,\qquad \det P\ne0`}</Eq>
<p>这是合同变换，描述同一个型在新变量中的表达。相似变换用 P⁻¹AP，描述同一个线性变换。正交 P 的逆恰为转置，此时两式一致。一般合同保秩、保惯性，但不保特征值，例如 P=2I 将 I 变成 4I。</p>
{worked('例 5.5','配方得到标准形','化 2x²+8xy+3y² 为标准形。',<><p>配成 2(x+2y)²−5y²。令 u=x+2y、v=y，逆变换 x=u−2v、y=v，对应 P 的两行为 (1,−2)、(0,1)，可逆但不正交。标准形为 2u²−5v²。</p><p>若所有平方项系数为零但存在 xy 项，先以 x=u+v、y=u−v 将 xy 写成 u²−v²，再配方。</p></>)}
{worked('例 5.6','正交变换保留主轴尺度','用正交变换化 3x²+2xy+3y² 为标准形。',<p>矩阵对角为 3、非对角为 1。向量 (1,1)ᵀ、(−1,1)ᵀ 分别对应 4、2，除 √2 后作为 Q 的列。代入 x=Qy 得 4y₁²+2y₂²。正交法保长度，对角元素是原特征值；配方法通常更快，所得对角元素可不同。</p>)}
<QuadraticLab/><Drill section={2}/></>;}
export function S4(){return <>
<BigQuestion>小球被推离原点后，二次型总会变大吗？</BigQuestion>
<p>标准形只含平方项。进一步把每个非零项通过实变量缩放化为 ±1，得到规范形。正、负、零项数是合同不变量，前两者之和为秩。正惯性指数等于使型严格为正的子空间的最大维数：若子空间维数比正项数还大，投影到正坐标一定有非零核向量，型值至多为零。负惯性指数同理。</p>
<p>实对称 A 对应正定型，当且仅当所有非零 x 满足 xᵀAx&gt;0，等价于所有特征值正，等价于标准形全为正平方，也等价于每个左上角顺序主子式均正。顺序主子式条件可由逐次配方得到：消元的第 k 个对角枢轴为 Δₖ/Δₖ₋₁（Δ₀=1）。反过来，正定限制到任何前 k 个坐标仍正定，故该块行列式为正。</p>
{worked('例 5.7','判断参数边界','讨论 x²+4xy+ay² 的正定范围及边界。',<p>Δ₁=1，Δ₂=a−4。a&gt;4 正定。直接配方 (x+2y)²+(a−4)y²，a=4 时半正定且有非零零值方向，a&lt;4 时不定。</p>)}
<p>负定要求所有特征值负；半正定允许零特征值，全部非负；半负定全部非正；同时有正负特征值就是不定。零型同时满足半正定和半负定。</p>
<Pitfall>diag(−1,−2) 行列式为正却负定。对角全正也不够，例如 x²+4xy+y² 在 (1,−1) 取负值。半正定不能只查顺序主子式非负，diag(0,−1) 的两阶顺序主子式都是零；可查所有主子式非负或直接查谱。</Pitfall><Drill section={3}/></>;}
export function S5(){return <>
<BigQuestion>先找特征方向，还是先配方？</BigQuestion>
<p>计算 Aᵏ 或改变线性映射的坐标，走相似路线。现在要化型 f(x)，则代入 x=Py 得合同。题目指定正交时，从实对称矩阵的标准正交特征基出发；只求惯性或判别参数时，优先观察配方或顺序主子式。</p>
{worked('例 5.8','从方程组到规范形','A 实对称且特征值是 0、−2、5。解释齐次组、标准形与规范形的关系。',<p>Ax=0 的解空间是零特征值对应的一维空间。正交变换给出 −2u²+5v²，再分别缩放得到 −s²+t²。因此秩为2，正负惯性指数各1，型不定。缩放后对角系数不再等于原特征值。</p>)}
<p><M>{T`\det(\lambda I-A)=0`}</M> 从第一章算行列式，<M>{T`(A-\lambda I)v=0`}</M> 用第四章求解，第三章解释特征基。第二章的矩阵乘法则负责验证 AP=PD 或 QᵀAQ=D。</p><Drill section={4}/><p><Link to="/finale">进入终章 · 全书复习与期末实战</Link></p></>;}

export function Chapter5Practice(){
  const questions=practice.flat();
  return <ChapterStudy chapter={5} count={questions.length}
    introduction="先辨认特征值与正交条件，再从矩阵运算走到配方、惯性和参数判定。以下按方法重排随堂题。">
    <PracticeLevels groups={[[0,5,9],[4,6,8],[1,2,3],[7,11,13],[10,12,14]]}
      strategies={['从三角阵、正交阵与标准形读出结论。','分别练习乘方、交叉项与配方。','沿同一特征方向研究多项式与逆矩阵。','把秩与正负性联系到对角形。','说明严格边界、重根维数和非零平方项的依据。']}
      render={(index,number,total,layer)=>{
        const [prompt,answer,explanation]=questions[index];
        return <QuestionView key={index} number={number} total={total}
          question={{type:'numeric',id:'five-practice-'+index,layer,prompt,answer,explanation}}/>;
      }}/>
  </ChapterStudy>;
}

export function Chapter5Exam(){
  const questions:ExamQuestion[]=practice.map((group,i)=>{
    const [prompt,answer,explanation]=group[1];
    return {id:`ch5-${i}`,type:'fill',points:20,topic:`§5.${i+1}`,prompt,fields:[{id:'answer',kind:'numeric',points:20,answer}],explanation};
  });
  return <ChapterStudy chapter={5} count={5} minutes={25}
    introduction="从五层训练中选取五道核心计算题，闭卷复测特征值性质、矩阵乘方、二次型的秩与正定性。">
    <TimedExam data={{title:'第五章 · 综合测试',durationMinutes:25,totalPoints:100,
      parts:[{id:'core',label:'一',title:'核心计算',questions}]}}/>
  </ChapterStudy>;
}
