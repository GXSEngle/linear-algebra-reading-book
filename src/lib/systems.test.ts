import { describe,it,expect } from 'vitest';
import { q,parseMatrix,solve,satisfies,gradeBasis,gradeGeneral,rowOp } from './systems';
import { tasks,examTasks,checkTask } from '../content/ch4/questions';
const m=parseMatrix;
describe('exact systems',()=>{
 it('normalizes fractions and rejects invalid values',()=>{expect(q('0.5').toString()).toBe('1/2');expect(q('-2/-4').toString()).toBe('1/2');expect(()=>q('1/0')).toThrow();expect(()=>m('1,2;3')).toThrow();});
 const cases:[string,string,number][]=[['0,0,0;0,0,0','无穷多解',0],['1,0,2;0,1,3','唯一解',2],['1,2,3;3,4,7','唯一解',2],['1,2,3;2,4,6','无穷多解',1],['1,2,3,1','无穷多解',1],['1,2,3;2,4,7','无解',1],['0,1,2;1,0,3','唯一解',2],['1/2,1/3,1;1/4,1/6,1/2','无穷多解',1],['0,0,1','无解',0],['1,0,1;0,1,2;1,1,3','唯一解',2],['0.000000000001,0,1;0,1,0','唯一解',2]];
 it.each(cases)('solves %s',(raw,type,rank)=>{const a=m(raw),s=solve(a);expect(s.type).toBe(type);expect(s.rank).toBe(rank);if(type!=='无解'){expect(satisfies(a,s.particular)).toBe(true);expect(gradeBasis(a,s.basis)).toBe(true);expect(gradeGeneral(a,s.particular,s.basis)).toBe(true);}});
 it('accepts alternate bases and affine origins, rejects incomplete/dependent bases',()=>{const a=m('1,2,-1,0');expect(gradeBasis(a,m('-4,2,0;1,0,1'))).toBe(true);expect(gradeBasis(a,m('-2,1,0;-4,2,0'))).toBe(false);expect(gradeBasis(a,m('-2,1,0'))).toBe(false);expect(gradeBasis(a,m('1,1,1;1,0,1'))).toBe(false);expect(gradeGeneral(m('1,2,3'),m('1,1')[0],m('4,-2'))).toBe(true);expect(gradeGeneral(m('1,2,3'),m('0,0')[0],m('-2,1'))).toBe(false);});
 it('rejects illegal operations and preserves solutions',()=>{const a=m('1,2,3;2,4,6');expect(()=>rowOp(a,'scale',0,0,q(0))).toThrow();expect(()=>rowOp(a,'add',0,0,q(1))).toThrow();for(const op of ['swap','scale','add']){const b=rowOp(a,op,0,1,q('2/3')).matrix;const s=solve(a);expect(gradeGeneral(b,s.particular,s.basis)).toBe(true);}});
 it.each(['0','1','3/2','-1'])('parameter branch %s',t=>{const v=q(t),s=solve([[q(1),q(1),q(2)],[q(0),v.mul(v.sub(q(1))),v]]);expect(s.type).toBe(t==='0'?'无穷多解':t==='1'?'无解':'唯一解');});
 it('checks every supplied automatic exercise answer',()=>{[...tasks,...examTasks].filter(t=>t.type!=='proof').forEach(t=>expect(checkTask(t,t.answer),t.prompt).toBe(true));});
 it('verifies textbook bases, affine solutions and model',()=>{expect(gradeBasis(m('1,2,-1,0,0;2,5,-1,1,0'),m('3,-1,1,0;2,-1,0,1'))).toBe(true);expect(gradeGeneral(m('1,2,-1,1;2,5,-1,3'),m('-1,1,0')[0],m('3,-1,1'))).toBe(true);expect(satisfies(m('3/4,-1/2,5;-1/4,1,5'),m('12,8')[0])).toBe(true);});
});
