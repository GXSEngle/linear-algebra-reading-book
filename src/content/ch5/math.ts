import { Q, q, reduce, type QM } from '@/lib/systems';

export function spectrum([ [a,b], [c,d] ]: QM) {
  const trace = a.add(d);
  const det = a.mul(d).sub(b.mul(c));
  const discriminant = a.sub(d).mul(a.sub(d)).add(q(4).mul(b).mul(c));
  const delta = Number(discriminant);
  return { trace, det, discriminant, values: discriminant.n < 0n ? [] :
    delta === 0 ? [Number(trace)/2] : [(Number(trace)+Math.sqrt(delta))/2,(Number(trace)-Math.sqrt(delta))/2] };
}

function integerRoot(value: bigint) {
  if (value < 2n) return value;
  let x = value;
  let y = (x + value/x)/2n;
  while (y < x) { x = y; y = (x+value/x)/2n; }
  return x;
}

export function exactSpaces(a: QM) {
  const { trace, discriminant: delta } = spectrum(a);
  if (delta.n < 0n) return [];
  const n = integerRoot(delta.n), d = integerRoot(delta.d);
  if (n*n !== delta.n || d*d !== delta.d) return null;
  const root = new Q(n,d);
  const sums = root.zero ? [trace] : [trace.add(root),trace.sub(root)];
  return sums.map(sum => {
    const value = sum.div(q(2));
    const shifted = a.map((row,i) => row.map((x,j) => i===j ? x.sub(value) : x));
    const reduced = reduce(shifted);
    const basis = [0,1].filter(j => !reduced.pivots.includes(j)).map(j => {
      const v = [q(0),q(0)];
      v[j] = q(1);
      reduced.pivots.forEach((p,i) => { v[p] = reduced.matrix[i][j].neg(); });
      return v;
    });
    return { value, shifted, reduced, basis };
  });
}

export function inertia(a: QM) {
  const {trace,det}=spectrum(a);
  if (det.n < 0n) return { positive:1, negative:1, zero:0, label:'不定' };
  const rank = det.zero ? (trace.zero ? 0 : 1) : 2;
  const positive = trace.n > 0n ? rank : 0;
  const negative = trace.n < 0n ? rank : 0;
  return {positive,negative,zero:2-rank,label:rank===0?'零二次型':positive===2?'正定':negative===2?'负定':positive?'半正定':'半负定'};
}

/** The columns, ordering, and nonzero scaling are supplied by the student. */
export function validateDiagonalization(a:QM, p:QM, diagonal:Q[]) {
  const size=a.length;
  if(p.length!==size || p.some(row=>row.length!==size) || diagonal.length!==size) return false;
  if(reduce(p).pivots.length!==size) return false;
  return a.every((row,i)=>diagonal.every((lambda,j)=>{
    const value=row.reduce((sum,x,k)=>sum.add(x.mul(p[k][j])),q(0));
    return value.sub(p[i][j].mul(lambda)).zero;
  }));
}
