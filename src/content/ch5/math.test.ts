import { expect, it } from 'vitest';
import { parseMatrix, satisfies, q } from '@/lib/systems';
import { exactSpaces, inertia, spectrum, validateDiagonalization } from './math';
import { makePaper } from '../finale/papers';
import { gradeField } from '@/components/exam/TimedExam';
import { multiplyMatrices } from '@/lib/math';

it('distinguishes scalar, defective, rotation and irrational spectra',()=>{
  expect(exactSpaces(parseMatrix('2,0;0,2'))?.[0].basis.length).toBe(2);
  expect(exactSpaces(parseMatrix('2,1;0,2'))?.[0].basis.length).toBe(1);
  expect(exactSpaces(parseMatrix('0,-1;1,0'))).toEqual([]);
  expect(exactSpaces(parseMatrix('0,2;1,0'))).toBeNull();
});
it('verifies a rational eigenbasis by substitution',()=>{
  const a=parseMatrix('4,1;2,3');
  const spaces=exactSpaces(a)!;
  expect(spaces.map(s=>String(s.value))).toEqual(['5','2']);
  for(const s of spaces) for(const v of s.basis)
    expect(satisfies(a.map((row,i)=>[...row,s.value.mul(v[i])]),v)).toBe(true);
  expect(spectrum(a).det.toString()).toBe('10');
});
it.each([
  ['0,0;0,0','零二次型'],['1,0;0,1','正定'],['-1,0;0,-1','负定'],
  ['1,1;1,1','半正定'],['-1,1;1,-1','半负定'],['0,1;1,0','不定'],
])('classifies %s exactly',(a,label)=>expect(inertia(parseMatrix(a)).label).toBe(label));

it.each(['A','B'] as const)('checks paper %s structure and inverse answers by multiplication',version=>{
  const b=version==='B';
  const paper=makePaper(version);
  expect(paper.parts.map(x=>x.questions.length)).toEqual([9,7,6]);
  expect(new Set(paper.parts.flatMap(p=>p.questions.map(q=>q.id))).size).toBe(22);
  expect(paper.parts.map(x=>x.questions.reduce((s,q)=>s+q.points,0))).toEqual([27,21,52]);
  for(const part of paper.parts) for(const question of part.questions) {
    if(question.type==='choice'){expect(question.correct).toBeLessThan(question.options.length);continue;}
    expect(question.fields.reduce((sum,f)=>sum+f.points,0)+(question.type==='comprehensive'?question.selfPoints:0)).toBe(question.points);
  }
  const block=b?[[1,0,2,0],[0,2,0,1],[1,0,3,0],[0,1,0,2]]:[[2,1,0,0],[1,1,0,0],[0,0,2,3],[0,0,1,2]];
  const small=b?[[1,2,0],[2,3,0],[0,0,-2]]:[[3,0,0],[0,2,1],[0,3,2]];
  for(const [i,a] of [block,small].entries()){
    const question=paper.parts[0].questions[2+i];
    if(question.type!=='fill'||question.fields[0].kind!=='matrix') throw Error('matrix field expected');
    const product=multiplyMatrices(a,question.fields[0].answer);
    product.forEach((row,r)=>row.forEach((v,c)=>expect(v).toBeCloseTo(Number(r===c))));
  }
  const numeric={id:'frac',kind:'numeric',points:3,answer:0.5} as const;
  expect(gradeField(numeric,'1/2',true).allCorrect).toBe(true);
  const aug=parseMatrix(b?'1,0,2,-1,3;0,2,-1,3,4;2,-2,5,-5,2':'2,-1,1,0,3;1,1,0,-2,0;5,-1,2,-2,6');
  const [p,s,t]=parseMatrix(b?'3,2,0,0;-2,1/2,1,0;1,-3/2,0,1':'1,-1,0,0;-1/3,1/3,1,0;2/3,4/3,0,1');
  expect(satisfies(aug,p)).toBe(true);
  expect([s,t].every(v=>satisfies(aug.map(r=>[...r.slice(0,-1),q(0)]),v))).toBe(true);
});

it('accepts reordered and rescaled columns but refuses singular changes of basis',()=>{
  const a=parseMatrix('2,1;0,3');
  expect(validateDiagonalization(a,parseMatrix('-2,1/2;-2,0'),[q(3),q(2)])).toBe(true);
  expect(validateDiagonalization(a,parseMatrix('-2,1/2;-2,0'),[q(2),q(3)])).toBe(false);
  expect(validateDiagonalization(a,parseMatrix('1,2;0,0'),[q(2),q(2)])).toBe(false);
});
