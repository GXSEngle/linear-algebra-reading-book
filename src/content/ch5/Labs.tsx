import { useState } from 'react';
import { ExactEditor } from '@/components/interactive/SystemsLabs';
import { LabFrame } from '@/components/interactive/LabFrame';
import { Eq } from '@/components/ui/Tex';
import { parseMatrix, texMatrix, type QM } from '@/lib/systems';
import { spectrum, exactSpaces, inertia } from './math';

const presets = [['伸缩','2,0;0,3'],['反射','1,0;0,-1'],['剪切','1,2;0,1'],['旋转','0,-1;1,0'],['奇异','1,0;0,0'],['重根','2,0;0,2']];
function MatrixInput({items,onChange,symmetric=false}:{items:string[][];onChange:(a:QM)=>void;symmetric?:boolean}) {
  const [preset,setPreset]=useState({text:items[0][1],version:0});
  return <><div className="sys-actions">{items.map(([label,text])=><button key={label} onClick={()=>{
    setPreset({text,version:preset.version+1}); onChange(parseMatrix(text));
  }}>{label}</button>)}</div>
  <ExactEditor key={preset.version} initial={preset.text} label={symmetric?'二阶实对称矩阵（非对角元是交叉项系数的一半）':'二阶实矩阵'} onChange={a=>{
    if(a.length!==2||a[0].length!==2) throw Error('请输入两行两列');
    if(symmetric&&!a[0][1].sub(a[1][0]).zero) throw Error('两个非对角元素须相等');
    onChange(a);
  }}/></>;
}

export function EigenLab() {
  const [a,setA]=useState(parseMatrix(presets[0][1]));
  const [angle,setAngle]=useState(0);
  const radians=angle*Math.PI/180;
  const x=Math.cos(radians),y=Math.sin(radians);
  const [[m,n],[p,r]]=a.map(row=>row.map(Number));
  const u=m*x+n*y,v=p*x+r*y;
  const scale=62/Math.max(1,Math.hypot(u,v));
  const spec=spectrum(a), spaces=exactSpaces(a);
  const basis=spaces?.flatMap(s=>s.basis.map(vector=>({vector,lambda:s.value})));
  const close=Math.abs(x*v-y*u)<=1e-8*Math.max(1,Math.hypot(u,v));
  return <LabFrame experiment="5.1" title="从方向到特征空间，再到对角化"><div className="systems">
    <MatrixInput items={presets} onChange={setA}/>
    <label>向量角度 {angle}°<input type="range" min="0" max="360" value={angle} onChange={e=>setAngle(+e.target.value)}/></label>
    <svg className="sys-plot" viewBox="-80 -80 160 160" role="img" aria-label="原方向直线与变换前后向量，蓝色为原向量，橙色为变换结果">
      <path d="M-80 0H80 M0 -80V80" stroke="currentColor" opacity=".25"/>
      <line x1={-90*x} y1={90*y} x2={90*x} y2={-90*y} stroke="currentColor" strokeDasharray="3 3"/>
      {[[x,y,'#347c99'],[u,v,'#bd682f']].map(([xx,yy,color])=><g key={color}><line x1="0" y1="0" x2={Number(xx)*scale} y2={-Number(yy)*scale} stroke={String(color)} strokeWidth="2"/><circle cx={Number(xx)*scale} cy={-Number(yy)*scale} r="3" fill={String(color)}/></g>)}
    </svg>
    <p>蓝色 v，橙色 Av。{close?`近似共线，λ≈${(x*u+y*v).toPrecision(5)}`:'当前方向未通过共线检验'}。数值检验阈值为 10⁻⁸·max(1,‖Av‖)。</p>
    <Eq>{String.raw`p(\lambda)=\lambda^2-(${spec.trace})\lambda+(${spec.det})=0`}</Eq>
    <p>{spec.values.length?`实根（近似显示）：${spec.values.map(x=>x.toPrecision(6)).join('，')}`:'判别式为负，无实特征值。'}</p>
    {spaces===null&&<p>实根含非有理根式。本实验只对有理根展示精确消元；可在纸上代入根式解齐次组。</p>}
    {spaces?.map(s=><details key={String(s.value)}><summary>λ={String(s.value)}，特征空间维数 {s.basis.length}</summary>
      <Eq>{String.raw`A-\lambda I=${texMatrix(s.shifted)}\sim ${texMatrix(s.reduced.matrix)}`}</Eq>
      {s.reduced.steps.map((step,i)=><div key={i}><p>{step.label}</p><Eq>{texMatrix(step.matrix)}</Eq></div>)}
      <p>一组基：{s.basis.map(v=>`(${v.join(', ')})ᵀ`).join('、')}</p>
    </details>)}
    {basis?.length===2 ? <><p>两列独立特征向量构成 P。按相同顺序填写 D。逐列满足 Avᵢ=λᵢvᵢ，所以 AP=PD。</p>
      <Eq>{`P=${texMatrix([0,1].map(j=>basis.map(b=>b.vector[j])))}, D=\\operatorname{diag}(${basis.map(b=>String(b.lambda)).join(',')})`}</Eq>
      <Eq>{`AP=PD=${texMatrix([0,1].map(j=>basis.map(b=>b.lambda.mul(b.vector[j]))))}`}</Eq></> :
      spaces!==null&&<p>在实数域上缺少两个独立特征向量，不能相似对角化。</p>}
    {spaces===null&&<p>判别式为正，两根不同，因此可在实数域对角化。</p>}
  </div></LabFrame>;
}

const forms=[['正定','3,1;1,3'],['负定','-3,1;1,-3'],['不定','1,2;2,1'],['半正定','1,1;1,1'],['零型','0,0;0,0']];
export function QuadraticLab() {
  const [a,setA]=useState(parseMatrix(forms[0][1]));
  const [level,setLevel]=useState(1);
  const [[m,b],[,n]]=a.map(row=>row.map(Number));
  const theta=Math.atan2(2*b,m-n)/2, c=Math.cos(theta),s=Math.sin(theta);
  const spec=spectrum(a), ins=inertia(a);
  const [l1,l2=l1]=ins.zero===2?[0,0]:ins.zero===1?
    (ins.positive ? [Number(spec.trace),0] : [0,Number(spec.trace)]) : spec.values;
  const svgLine=(x:number,y:number,dx:number,dy:number,key:string)=><line key={key} x1={x-dx} y1={y-dy} x2={x+dx} y2={y+dy} stroke="#bd682f" strokeWidth=".045"/>;
  const curve= (coords:number[][],key:string) => <polyline key={key} points={coords.map(([u,v])=>`${c*u-s*v},${-s*u-c*v}`).join(' ')} fill="none" stroke="#bd682f" strokeWidth=".045"/>;
  const sample=(fn:(t:number)=>number[][][number],start:number,end:number)=>Array.from({length:161},(_,i)=>fn(start+(end-start)*i/160));
  let shape:React.ReactNode=null, description='空集';
  if(ins.zero===2&&level===0){description='整个平面';shape=<rect x="-4" y="-4" width="8" height="8" fill="#bd682f" opacity=".14"/>;}
  else if(ins.zero===1){
    const first=l1!==0, ratio=level/(first?l1:l2);
    if(ratio>=0){description=ratio===0?'一条直线':'两条平行直线';shape=(ratio===0?[0]:[-Math.sqrt(ratio),Math.sqrt(ratio)]).map((t,i)=>first?svgLine(c*t,-s*t,12*s,12*c,String(i)):svgLine(-s*t,-c*t,12*c,-12*s,String(i)));}
  } else if(ins.positive===1&&ins.negative===1){
    if(level===0){description='两条相交直线';shape=[-1,1].map(dir=>{const k=dir*Math.sqrt(-l1/l2);return svgLine(0,0,12*(c-s*k),-12*(s+c*k),String(dir));});}
    else {description='双曲线';shape=[-1,1].map(dir=>curve(sample(t=>level>0?
      [dir*Math.hypot(Math.sqrt(level/l1),Math.sqrt(-l2/l1)*t),t]:
      [t,dir*Math.hypot(Math.sqrt(level/l2),Math.sqrt(-l1/l2)*t)],-6,6),String(dir)));}
  } else if(ins.zero===0&&level===0){description='原点';shape=<circle r=".07" fill="#bd682f"/>;}
  else if(ins.zero===0&&level/l1>0){description='椭圆（含圆）';shape=curve(sample(t=>[Math.sqrt(level/l1)*Math.cos(t),Math.sqrt(level/l2)*Math.sin(t)],0,2*Math.PI),'ellipse');}
  return <LabFrame experiment="5.3" title="旋转主轴、观察等高线、判断正定性"><div className="systems">
    <MatrixInput items={forms} onChange={setA} symmetric/>
    <Eq>{String.raw`f(x,y)=(${a[0][0]})x^2+(${a[0][1].add(a[0][1])})xy+(${a[1][1]})y^2,\quad A=${texMatrix(a)}`}</Eq>
    <label>等高线水平 h={level}<input type="range" min="-6" max="6" step=".5" value={level} onChange={e=>setLevel(+e.target.value)}/></label>
    <svg className="sys-plot" viewBox="-4 -4 8 8" role="img" aria-label={`等高线为${description}，虚线为主轴`}>
      <path d="M-4 0H4 M0 -4V4" stroke="currentColor" opacity=".3" strokeWidth=".025"/>
      <path d={`M${-6*c} ${6*s}L${6*c} ${-6*s} M${6*s} ${6*c}L${-6*s} ${-6*c}`} stroke="currentColor" strokeWidth=".025" strokeDasharray=".15 .12"/>{shape}
    </svg>
    <p>{description}。窗口范围 ±4。主轴角 θ≈{(theta*180/Math.PI).toFixed(2)}°，虚线表示新坐标轴。</p>
    <Eq>{String.raw`x=Qy,\quad Q=\begin{bmatrix}${c.toFixed(4)}&${(-s).toFixed(4)}\\${s.toFixed(4)}&${c.toFixed(4)}\end{bmatrix},\quad Q^TAQ\approx\operatorname{diag}(${l1.toPrecision(5)},${l2.toPrecision(5)})`}</Eq>
    <p>精确顺序主子式 Δ₁={String(a[0][0])}，Δ₂={String(spec.det)}。{ins.label}，正、负、零项分别为 {ins.positive}、{ins.negative}、{ins.zero}。</p>
  </div></LabFrame>;
}
