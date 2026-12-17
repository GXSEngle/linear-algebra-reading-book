import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const base=process.env.BASE_URL || 'http://127.0.0.1:5173';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const page=await browser.newPage({viewport:{width:1360,height:900}});const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
try {
await page.goto(base+'/chapter/4');
await page.waitForSelector('.lab-frame');
assert.equal(await page.locator('.book-section').count(),5);assert.equal(await page.locator('.lab-frame').count(),6);assert.equal(await page.locator('.katex-error').count(),0);
const labs=page.locator('.lab-frame');
for(const [name,result] of [['平行','无解'],['重合','无穷多解'],['垂直','唯一解'],['恒等式','无穷多解'],['矛盾行','无解']]){await labs.nth(0).getByRole('button',{name,exact:true}).click();assert.ok((await labs.nth(0).innerText()).includes(result));}
await labs.nth(1).getByRole('button',{name:'自动下一步',exact:true}).click();assert.ok((await labs.nth(1).innerText()).includes('第 1 步'));await labs.nth(1).getByRole('button',{name:'撤销',exact:true}).click();await labs.nth(1).getByRole('button',{name:'重做',exact:true}).click();await labs.nth(1).getByRole('button',{name:'自动消元演示',exact:true}).click();await labs.nth(1).getByRole('button',{name:'重置',exact:true}).click();
await labs.nth(1).getByLabel('操作',{exact:true}).selectOption('scale');await labs.nth(1).getByLabel('倍数',{exact:true}).fill('0');await labs.nth(1).getByRole('button',{name:'执行一步'}).click();assert.ok((await labs.nth(1).innerText()).includes('倍乘系数不能为零'));
await labs.nth(1).getByLabel('倍数',{exact:true}).fill('1/2');await labs.nth(1).getByRole('button',{name:'执行一步'}).click();assert.ok((await labs.nth(1).innerText()).includes('第 1 步'));await labs.nth(1).getByLabel('操作',{exact:true}).selectOption('swap');await labs.nth(1).getByRole('button',{name:'执行一步'}).click();await labs.nth(1).getByLabel('操作',{exact:true}).selectOption('add');await labs.nth(1).getByRole('button',{name:'执行一步'}).click();assert.ok((await labs.nth(1).innerText()).includes('第 3 步'));
await labs.nth(2).getByRole('button',{name:'改 b：不相容'}).click();assert.ok((await labs.nth(2).innerText()).includes('无解'));
await labs.nth(3).getByRole('button',{name:'零矩阵',exact:true}).click();assert.ok((await labs.nth(3).innerText()).includes('解空间维数：2'));await labs.nth(3).getByRole('button',{name:'单位矩阵',exact:true}).click();assert.ok((await labs.nth(3).innerText()).includes('只有零解'));
await labs.nth(4).getByLabel('平移自由参数').fill('1');assert.ok((await labs.nth(4).innerText()).includes('(1, 1)'));
await labs.nth(5).getByLabel('λ 精确值').fill('0');assert.ok((await labs.nth(5).innerText()).includes('无穷多解'));await labs.nth(5).getByLabel('λ 精确值').fill('1');assert.ok((await labs.nth(5).innerText()).includes('无解'));
const qs=page.locator('.ch4-question');await qs.nth(6).locator('textarea').fill('-4,2,0\n1,0,1');await qs.nth(6).getByRole('button',{name:'提交',exact:true}).click();assert.ok((await qs.nth(6).innerText()).includes('回答正确'));await qs.nth(6).getByRole('button',{name:'重新作答'}).click();assert.equal(await qs.nth(6).locator('textarea').inputValue(),'');
await page.goto(base+'/chapter/4');await page.screenshot({path:'_shots/ch4-desktop.png',fullPage:false});
for(const width of [360,390,768,1360]){await page.setViewportSize({width,height:900});for(const route of ['/chapter/4','/chapter/4/practice','/chapter/4/exam']){await page.goto(base+route);await page.waitForSelector('h1');assert.equal(await page.locator('.katex-error').count(),0);const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert.equal(overflow,false,`${route} overflow ${width}`);if(width===390&&route==='/chapter/4')await page.screenshot({path:'_shots/ch4-mobile.png'});}}
await page.goto(base+'/chapter/4/exam');const answers=['1','2','0','15','11/7,9/7,-6/7','1,1,0;-2,0,1','4,0,0;1,1,0;-2,0,1','-1','0','3,-1,0;-1,-2,1'];for(let i=0;i<answers.length;i++){const item=page.locator('.ch4-question').nth(i);if(await item.locator('textarea').count())await item.locator('textarea').fill(answers[i]);else await item.locator('input[type=radio]').nth(+answers[i]).check();await item.getByRole('button',{name:'提交',exact:true}).click();}await page.getByRole('button',{name:'完成测试并查看诊断'}).click();assert.ok((await page.locator('h2').last().innerText()).includes('100 / 100'));
for(const route of ['/','/chapter/2','/chapter/3','/contents']){await page.goto(base+route);await page.waitForSelector('h1');assert.equal(await page.locator('.katex-error').count(),0);}
assert.deepEqual(errors,[]);console.log('PASS chapter 4 labs, grading, 100-point diagnostic, responsive routes, chapter 1–3 smoke checks; no console errors');
} finally {await browser.close();}
