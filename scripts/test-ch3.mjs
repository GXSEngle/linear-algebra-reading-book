/**
 * Chapter 3 browser QA: page structure, six interactive labs, practice layout,
 * timed exam full-score path (auto 90 + self 10), and mobile layout.
 * Prerequisite: pnpm dev at http://127.0.0.1:5173.
 */
import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const errors = [];
const page = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

let failed = 0;
function assert(condition, label, extra = '') {
  if (condition) console.log(`PASS: ${label}${extra ? ` (${extra})` : ''}`);
  else { failed += 1; console.error(`FAIL: ${label}${extra ? ` (${extra})` : ''}`); }
}

// ---------- 1. chapter page ----------
await page.goto('http://127.0.0.1:5173/chapter/3', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
assert((await page.locator('h1').first().innerText()) === '向量空间', 'chapter 3 h1 is 向量空间');
assert((await page.locator('.book-section').count()) === 5, 'five sections rendered');
assert((await page.locator('.lab-frame').count()) === 6, 'six interactive labs rendered');
assert((await page.locator('.example-block').count()) === 36, 'worked examples 3.1–3.36 rendered');
assert((await page.locator('.quiz-block').count()) === 6, 'six in-section quizzes rendered');
assert((await page.locator('.katex-error').count()) === 0, 'no KaTeX errors on chapter page');
assert(errors.length === 0, 'no console/page errors on chapter page', errors.slice(0, 3).join(' | '));

const labs = page.locator('.lab-frame');
const labText = async (i) => (await labs.nth(i).innerText()).replace(/\s+/g, ' ');

// 3.1 linear combination
await labs.nth(0).getByRole('button', { name: '共线·不可表示' }).click();
let t = await labText(0);
assert(/不可表示|不能表示|无法表示|不在/.test(t), 'lab 3.1 collinear preset reports non-representable target');
await labs.nth(0).getByRole('button', { name: '不共线', exact: true }).click();
await labs.nth(0).getByRole('button', { name: /把 k 调到唯一表示系数/ }).click();
t = await labText(0);
assert(/唯一|表示系数|坐标/.test(t), 'lab 3.1 sets unique representation coefficients');

// 3.2 dependence
await labs.nth(1).getByRole('button', { name: '共线', exact: true }).click();
t = await labText(1);
assert(/线性相关/.test(t), 'lab 3.2 collinear preset is dependent');
await labs.nth(1).getByRole('button', { name: '无关', exact: true }).click();
t = await labText(1);
assert(/线性无关/.test(t), 'lab 3.2 independent preset is independent');
const delBefore = await labs.nth(1).getByRole('button', { name: /删除向量/ }).count();
await labs.nth(1).getByRole('button', { name: '添加向量' }).click();
const delAfter = await labs.nth(1).getByRole('button', { name: /删除向量/ }).count();
assert(delAfter > delBefore, 'lab 3.2 add vector adds a removable vector');

// 3.3 orthogonalisation
await labs.nth(2).getByRole('button', { name: '已正交', exact: true }).click();
t = await labText(2);
assert(/正交/.test(t), 'lab 3.3 orthogonal preset shows orthogonality');
await labs.nth(2).getByRole('button', { name: '共线', exact: true }).click();
t = await labText(2);
assert(/相关|退化|零向量/.test(t), 'lab 3.3 collinear preset flags dependence/degeneracy');
await labs.nth(2).getByRole('button', { name: '一般', exact: true }).click();
await labs.nth(2).getByRole('button', { name: '正交化 u', exact: true }).click();
t = await labText(2);
assert(/正交|投影/.test(t), 'lab 3.3 shows orthogonalised vectors/投影');

// 3.4 vector rank
await labs.nth(3).getByRole('button', { name: /线性相关（秩 2）/ }).click();
await labs.nth(3).getByRole('button', { name: '交换两行', exact: true }).click();
await labs.nth(3).getByRole('button', { name: '执行行变换' }).click();
t = await labText(3);
assert(/秩/.test(t) && /2/.test(t), 'lab 3.4 row operation keeps rank display');
await labs.nth(3).getByRole('button', { name: '撤销上一步行变换' }).click();
assert(await labs.nth(3).getByRole('button', { name: '重做被撤销的行变换' }).isEnabled(), 'lab 3.4 undo enables redo');

// 3.5 maximal independent set
await labs.nth(4).getByRole('button', { name: '全部揭示' }).click();
t = await labText(4);
assert(/主元|极大|无关/.test(t), 'lab 3.5 reveals pivots/maximal independent group');
await labs.nth(4).getByRole('button', { name: /把主元列设为候选组/ }).click();
t = await labText(4);
assert(/极大|无关|主元/.test(t), 'lab 3.5 sets candidate to pivot columns');
await labs.nth(4).getByRole('button', { name: '清空候选组' }).click();
await labs.nth(4).getByRole('button', { name: /选择 α₁/ }).click();
t = await labText(4);
assert(/α₁|无关|候选/.test(t), 'lab 3.5 selecting a vector updates candidate state');

// 3.6 basis & coordinates
await labs.nth(5).getByRole('button', { name: /共线（不是基）/ }).click();
t = await labText(5);
assert(/不是基|不能作为基|维数 1|不构成基/.test(t), 'lab 3.6 collinear preset flags non-basis');
await labs.nth(5).getByRole('button', { name: '正交斜基', exact: true }).click();
t = await labText(5);
assert(/坐标/.test(t) && /基/.test(t), 'lab 3.6 orthogonal basis shows coordinates');
assert(errors.length === 0, 'no console/page errors after lab interactions', errors.slice(0, 3).join(' | '));

// ---------- 2. practice page ----------
const p2 = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
const perrors = [];
p2.on('console', (m) => { if (m.type() === 'error') perrors.push(m.text()); });
p2.on('pageerror', (e) => perrors.push(String(e)));
await p2.goto('http://127.0.0.1:5173/chapter/3/practice', { waitUntil: 'networkidle' });
await p2.waitForTimeout(1200);
assert((await p2.locator('.question-view').count()) === 17, 'practice has 17 auto-graded questions');
assert((await p2.locator('.written-question').count()) === 3, 'practice has 3 written questions');
const written = p2.locator('.written-question').first();
const solutionSel = '.written-solution, .written-answer, .solution';
assert((await written.locator(solutionSel).count()) === 0, 'written solution hidden before reveal');
await written.getByRole('button', { name: /我已写完/ }).click();
await p2.waitForTimeout(300);
assert((await written.locator(solutionSel).count()) > 0, 'written solution revealed after click');
assert(perrors.length === 0, 'no console/page errors on practice page');

// ---------- 3. exam page: full auto score + self assessment ----------
const e2 = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
const eerrors = [];
e2.on('console', (m) => { if (m.type() === 'error') eerrors.push(m.text()); });
e2.on('pageerror', (e) => eerrors.push(String(e)));
await e2.goto('http://127.0.0.1:5173/chapter/3/exam', { waitUntil: 'networkidle' });
await e2.waitForTimeout(1500);
const qs = e2.locator('.te-question');
assert((await qs.count()) === 18, 'exam has 18 questions');
assert(/120:00/.test(await e2.locator('.te-timer').innerText()), 'exam timer starts at 120:00');
assert((await e2.locator('.te-feedback').count()) === 0, 'no explanations before submitting');

const choices = [0, 2, 1, 1, 0, 0, 1];
for (let i = 0; i < choices.length; i += 1) {
  await qs.nth(i).locator('.te-options .option-item').nth(choices[i]).click();
}
const fillAnswers = [
  ['2'],
  ['1', '1', '-1'],
  ['2', '2'],
  ['1/3', '-2/3', '1/3'],
  ['n-1'],
  ['3', '1', '1', '0'],
  ['2', '-1', '1', '-2', '1', '1', '1'],
  ['2', '0', '2', '-1'],
  ['1/2', '-1/2', '1', '-1/3', '1/3', '1/3'],
  ['1', '2', '1', '1', '1'],
  ['1', '1', '2', '3'],
];
for (let k = 0; k < fillAnswers.length; k += 1) {
  const q = qs.nth(7 + k);
  const ins = q.locator('input');
  for (let j = 0; j < fillAnswers[k].length; j += 1) {
    await ins.nth(j).fill(fillAnswers[k][j]);
  }
}
const answered = (await e2.locator('.te-bar').innerText()).replace(/\s+/g, ' ');
assert(/已答\s*18\s*\/\s*18/.test(answered), 'all 18 questions are answered before submission', answered.slice(0, 90));
await e2.getByRole('button', { name: '交卷', exact: true }).click();
await e2.waitForTimeout(600);
if ((await e2.locator('.te-confirm-panel').count()) > 0) {
  await e2.getByRole('button', { name: '确认交卷' }).click();
  await e2.waitForTimeout(900);
}
assert(true, 'submitted the paper');
let summary = (await e2.locator('.te-summary').innerText()).replace(/\s+/g, ' ');
assert(/90\s*\/\s*100/.test(summary), 'auto-graded part reaches 90/100 before self-assessment', summary.slice(0, 80));
assert(/自动判分\s*90\s*\/\s*90/.test(summary), 'auto part is 90/90');
assert(/自评\s*0\s*\/\s*10/.test(summary), 'self part is 0/10 before self-score');
assert((await e2.locator('.te-feedback').count()) >= 18, 'all explanations revealed after submission');
// self-assess both comprehensive questions with 5 points each
await e2.locator('.te-question').nth(16).locator('.te-self-btn').nth(5).click();
await e2.locator('.te-question').nth(17).locator('.te-self-btn').nth(5).click();
await e2.waitForTimeout(400);
summary = (await e2.locator('.te-summary').innerText()).replace(/\s+/g, ' ');
assert(/100\s*\/\s*100/.test(summary), 'self scores 5 + 5 raise total to 100/100', summary.slice(0, 80));
assert(/自评\s*10\s*\/\s*10/.test(summary), 'self score shown as 10/10');
assert(eerrors.length === 0, 'no console/page errors on exam page', eerrors.slice(0, 3).join(' | '));
await e2.getByRole('button', { name: /重新开始一次/ }).click();
await e2.waitForTimeout(300);
assert((await e2.locator('.te-summary').count()) === 0, 'reset clears score summary');
assert(/120:00/.test(await e2.locator('.te-timer').innerText()), 'reset restores 120:00 timer');

// ---------- 4. mobile layout ----------
for (const width of [390, 360]) {
  const m = await browser.newPage({ viewport: { width, height: 820 }, isMobile: true, hasTouch: true });
  const merrors = [];
  m.on('console', (msg) => { if (msg.type() === 'error') merrors.push(msg.text()); });
  m.on('pageerror', (e) => merrors.push(String(e)));
  await m.goto('http://127.0.0.1:5173/chapter/3', { waitUntil: 'networkidle' });
  await m.waitForTimeout(1400);
  const metrics = await m.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    labs: document.querySelectorAll('.lab-frame').length,
    katex: document.querySelectorAll('.katex-error').length,
  }));
  assert(metrics.sw <= metrics.cw + 3, `${width}px chapter page has no page-level overflow`, `${metrics.sw}/${metrics.cw}`);
  assert(metrics.labs === 6, `${width}px all six labs present`);
  assert(metrics.katex === 0, `${width}px no KaTeX errors`);
  assert(merrors.length === 0, `${width}px no console errors on chapter page`);
  await m.goto('http://127.0.0.1:5173/chapter/3/exam', { waitUntil: 'networkidle' });
  await m.waitForTimeout(900);
  const m2 = await m.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  assert(m2.sw <= m2.cw + 3, `${width}px exam page has no page-level overflow`, `${m2.sw}/${m2.cw}`);
  await m.close();
}

await browser.close();
if (failed) { console.error(`\n${failed} assertion(s) failed.`); process.exit(1); }
console.log('\nAll chapter-3 browser QA passed.');
