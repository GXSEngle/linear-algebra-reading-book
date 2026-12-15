/**
 * Answer every in-section quiz question of chapter 3 with the key parsed from
 * the source and verify the real Quiz UI marks all of them correct.
 * Prerequisite: pnpm dev at http://127.0.0.1:5173.
 */
import fs from 'node:fs';
import { chromium } from 'playwright-core';
const files = ['s1','s2a','s2b','s3','s4','s5'];
const answers = {};
for (const f of files) {
  const s = fs.readFileSync(`src/content/ch3/${f}.tsx`, 'utf8');
  const re = /id: '(ch3-[^']+-q\d+)'/g;
  const matches = [...s.matchAll(re)];
  const arr = [];
  for (let k=0;k<matches.length;k++) {
    const start = matches[k].index;
    const end = k+1<matches.length ? matches[k+1].index : s.length;
    const block = s.slice(start, end);
    const type = (block.match(/type: '([^']+)'/)||[])[1];
    let answer;
    if (type==='single') answer = Number((block.match(/correct: (\d+)/)||[])[1]);
    else if (type==='multiple') answer = ((block.match(/correct: (\[[^\]]*\])/)||[])[1]||'').replace(/[\[\]\s]/g,'').split(',').filter(Boolean).map(Number);
    else if (type==='boolean') answer = (block.match(/answer: (true|false)/)||[])[1] === 'true';
    else if (type==='numeric') answer = (block.match(/answer: ([-+]?[0-9]*\.?[0-9]+(?:\/[0-9]+)?)/)||[])[1];
    else if (type==='multiNumeric') answer = [...block.matchAll(/answer: ([-+]?[0-9]*\.?[0-9]+(?:\/[0-9]+)?)/g)].map(m=>m[1]);
    else if (type==='matrix') { const m = block.match(/answer: (\[\[[\s\S]*?\]\])/); answer = m ? [...m[1].matchAll(/-?[0-9]+(?:\.[0-9]+)?/g)].map(x=>x[0]) : []; }
    else if (type==='expression') answer = (block.match(/expected: '([^']+)'/)||[])[1];
    arr.push({id: matches[k][1], type, answer});
  }
  answers[f] = arr;
}
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
const errs=[]; page.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); page.on('pageerror',e=>errs.push(String(e)));
await page.goto('http://127.0.0.1:5173/chapter/3', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
const blocks = page.locator('.quiz-block');
if ((await blocks.count()) !== 6) throw new Error('expected 6 quiz blocks');
let total=0, correct=0; const fails=[];
for (let b=0;b<await blocks.count();b++) {
  const qb = blocks.nth(b);
  const list = answers[files[b]];
  for (let qi=0; qi<list.length; qi++) {
    const {id, type, answer} = list[qi];
    total++;
    const inputs = qb.locator('input');
    if (type==='single') await qb.locator('.option-item').nth(answer).click();
    else if (type==='multiple') { for (const idx of answer) await qb.locator('.option-item').nth(idx).click(); }
    else if (type==='boolean') {
      const texts = await qb.locator('.option-item').allInnerTexts();
      let idx = -1;
      for (let i=0;i<texts.length;i++) { const t=texts[i].replace(/\s+/g,''); if (answer ? (t.includes('正确') && !t.includes('不正确') && !t.includes('错误')) : t.includes('错误')) { idx=i; break; } }
      if (idx<0) idx = answer ? 0 : 1;
      await qb.locator('.option-item').nth(idx).click();
    } else if (type==='numeric' || type==='expression') {
      await inputs.first().fill(String(answer));
    } else {
      const vals = Array.isArray(answer) ? answer : [answer];
      for (let i=0;i<vals.length;i++) await inputs.nth(i).fill(String(vals[i]));
    }
    await qb.getByRole('button', { name: '提交答案' }).click();
    await page.waitForTimeout(180);
    const txt = (await qb.innerText()).replace(/\s+/g,' ');
    const ok = /回答正确/.test(txt);
    if (ok) correct++; else fails.push({id, type, answer, snippet: txt.slice(-260)});
    const next = qb.getByRole('button', { name: '下一题' });
    if (await next.count() && await next.first().isVisible()) { await next.first().click(); await page.waitForTimeout(160); }
  }
}
console.log(`quizzes correct: ${correct}/${total}`);
for (const f of fails) console.log('FAIL', f.id, f.type, JSON.stringify(f.answer), '\n  ', f.snippet);
if (errs.length) { console.error('console errors:', errs.slice(0, 4)); process.exit(1); }
if (fails.length || correct !== total) { console.error(`FAILED: ${correct}/${total} correct`); process.exit(1); }
console.log('All chapter-3 in-section quiz answers verified correct.');
await browser.close();
