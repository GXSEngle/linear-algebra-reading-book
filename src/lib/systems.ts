/** Exact rational arithmetic. Decimal input means its exact finite decimal value. */
export class Q {
  readonly n: bigint; readonly d: bigint;
  constructor(n: bigint | number, d: bigint | number = 1) {
    let a = BigInt(n), b = BigInt(d);
    if (!b) throw Error('分母不能为零');
    if (b < 0n) { a = -a; b = -b; }
    let x = a < 0n ? -a : a, y = b;
    while (y) { const t = x % y; x = y; y = t; }
    this.n = a / x; this.d = b / x;
  }
  add(b: Q) { return new Q(this.n*b.d+b.n*this.d,this.d*b.d); }
  neg() { return new Q(-this.n,this.d); }
  sub(b: Q) { return this.add(b.neg()); }
  mul(b: Q) { return new Q(this.n*b.n,this.d*b.d); }
  div(b: Q) { return new Q(this.n*b.d,this.d*b.n); }
  get zero() { return this.n === 0n; }
  toString() { return this.d === 1n ? String(this.n) : `${this.n}/${this.d}`; }
  valueOf() { return Number(this.n)/Number(this.d); }
}
export const q = (raw: string | number): Q => {
  const s = String(raw).trim().replace(/−/g,'-');
  if (s.length > 80) throw Error('数字过长（最多80字符）');
  const parts = s.split('/');
  if (parts.length === 2) return q(parts[0]).div(q(parts[1]));
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) throw Error('请输入整数、小数或分数');
  const decimals = s.split('.')[1]?.length ?? 0;
  return new Q(BigInt(s.replace('.','')),10n**BigInt(decimals));
};
export type QM = Q[][];
export const parseMatrix = (s: string): QM => {
  const rows = s.trim().split(/[;；\n]+/).map(r=>r.trim().split(/[,，\s]+/).map(q));
  if (!rows.length || !rows[0].length || rows.length>6 || rows[0].length>7 || rows.some(r=>r.length!==rows[0].length)) throw Error('各行长度须相同，最多6行7列');
  return rows;
};
export const matrixText = (a: QM) => a.map(r=>r.join(', ')).join('\n');
export type Step = { matrix: QM; label: string; rows: number[] };
export function rowOp(a: QM, op: string, i: number, j: number, k: Q): Step {
  const b = a.map(r=>r.slice());
  if (!b[i] || !b[j]) throw Error('行号越界');
  if (op==='swap') { [b[i],b[j]]=[b[j],b[i]]; }
  else if(op==='scale') { if(k.zero) throw Error('倍乘系数不能为零'); b[i]=b[i].map(v=>v.mul(k)); }
  else { if(i===j) throw Error('倍加必须选择不同行'); b[i]=b[i].map((v,c)=>v.add(k.mul(b[j][c]))); }
  return {matrix:b, rows:op==='scale'?[i]:[i,j], label:op==='swap'?`R${i+1} ↔ R${j+1}`:op==='scale'?`R${i+1} ← (${k})R${i+1}`:`R${i+1} ← R${i+1} + (${k})R${j+1}`};
}
export function reduce(a: QM, columns = a[0].length) {
  let b=a.map(r=>r.slice()); const steps: Step[]=[]; const pivots: number[]=[];
  const apply=(op:string,i:number,j:number,k:Q)=>{const s=rowOp(b,op,i,j,k);steps.push(s);b=s.matrix;};
  let r=0;
  for(let c=0;c<columns && r<b.length;c++) {
    const p=b.findIndex((row,i)=>i>=r&&!row[c].zero);
    if(p<0) continue;
    if(p!==r) apply('swap',r,p,q(1));
    if(b[r][c].toString()!=='1') apply('scale',r,r,q(1).div(b[r][c]));
    for(let i=0;i<b.length;i++) if(i!==r&&!b[i][c].zero) apply('add',i,r,b[i][c].neg());
    pivots.push(c);r++;
  }
  return {matrix:b,steps,pivots};
}
export function solve(a: QM) {
  const n=a[0].length-1;
  if(n<1) throw Error('增广矩阵至少两列');
  const red=reduce(a,n), rank=red.pivots.length;
  const inconsistent=red.matrix.some(r=>r.slice(0,n).every(v=>v.zero)&&!r[n].zero);
  const free=Array.from({length:n},(_,i)=>i).filter(i=>!red.pivots.includes(i));
  const particular=Array.from({length:n},()=>q(0));
  red.pivots.forEach((c,i)=>particular[c]=red.matrix[i][n]);
  const basis=free.map(f=>{const v=Array.from({length:n},()=>q(0));v[f]=q(1);red.pivots.forEach((c,i)=>v[c]=red.matrix[i][f].neg());return v;});
  return {...red,n,rank,augRank:rank+Number(inconsistent),free,particular,basis,type:inconsistent?'无解':rank===n?'唯一解':'无穷多解'};
}
export function satisfies(a: QM, v: Q[], homogeneous=false) {
  const n=a[0].length-1;
  return v.length===n && a.every(r=>r.slice(0,n).reduce((s,x,j)=>s.add(x.mul(v[j])),q(0)).sub(homogeneous?q(0):r[n]).zero);
}
export function gradeBasis(a: QM, vectors: Q[][]) {
  const s=solve(a);
  return vectors.length===s.n-s.rank && vectors.every(v=>satisfies(a,v,true)) && (vectors.length===0 || reduce(vectors).pivots.length===vectors.length);
}
export function gradeGeneral(a: QM, p: Q[], vectors: Q[][]) { return solve(a).type!=='无解' && satisfies(a,p) && gradeBasis(a,vectors); }
export const texMatrix=(a:QM)=>String.raw`\begin{bmatrix}${a.map(r=>r.map(v=>v.toString()).join('&')).join('\\\\')}\end{bmatrix}`;
