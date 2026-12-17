import { strict as assert } from 'node:assert';
import { chromium } from 'playwright-core';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
});
const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
try {
  for (const route of ['/', '/chapter/2', '/chapter/3', '/chapter/4', '/chapter/5', '/chapter/5/practice', '/chapter/5/exam', '/finale', '/finale/exam/A', '/finale/exam/B', '/contents', '/guide']) {
    await page.goto(base + route);
    await page.waitForSelector('h1, .te-shell');
    assert.equal(await page.locator('.katex-error').count(), 0, route);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), route + ' narrow layout');
  }
  assert.deepEqual(await page.locator('.week-block .day-table tbody').evaluateAll(tables => tables.map(t => t.rows.length)), [7,7,7,9]);
  await page.goto(base + '/chapter/5');
  await page.getByRole('button', { name: '旋转', exact: true }).click();
  await page.getByText('判别式为负，无实特征值。', { exact: true }).waitFor();
  await page.getByRole('button', { name: '剪切', exact: true }).click();
  await page.getByText('在实数域上缺少两个独立特征向量，不能相似对角化。').waitFor();
  await page.getByRole('button', { name: '零型', exact: true }).click();
  await page.getByRole('slider', { name: /等高线/ }).fill('0');
  await page.getByRole('img', { name: '等高线为整个平面，虚线为主轴' }).waitFor();
  await page.goto(base + '/finale');
  await page.getByRole('searchbox').fill('惯性');
  assert.ok(await page.locator('.finale-entry').count() < 27);
  await page.getByRole('checkbox').first().check();
  await page.reload();
  assert.equal(await page.getByRole('checkbox').first().isChecked(), true);
  await page.goto(base + '/finale/exam/A');
  assert.equal(await page.locator('.te-question').count(), 22);
  await page.locator('#te-f1 input[type=text]').fill('2');
  await page.locator('#te-f1 input[type=checkbox]').check();
  await page.locator('#te-f6 textarea').fill('特解加齐次方向');
  await page.reload();
  assert.equal(await page.locator('#te-f1 input[type=text]').inputValue(), '2');
  assert.equal(await page.locator('#te-f1 input[type=checkbox]').isChecked(), true);
  assert.equal(await page.locator('#te-f6 textarea').inputValue(), '特解加齐次方向');
  await page.getByRole('button', { name: '交卷并查看成绩' }).last().click();
  await page.getByRole('button', { name: '确认交卷' }).click();
  await page.getByRole('region', { name: '成绩反馈' }).waitFor();
  await page.getByRole('button', { name: '练习模式' }).click();
  await page.getByRole('textbox', { name: /你的答案/ }).fill('2');
  await page.getByRole('button', { name: '提交', exact: true }).click();
  await page.getByText('正确', { exact: true }).waitFor();
  await page.goto(base + '/finale/exam/B');
  assert.equal(await page.locator('#te-f1 input[type=text]').inputValue(), '');
  await page.setViewportSize({width:1360,height:900});
  await page.goto(base + '/chapter/5#sec-5-3');
  await page.locator('#sec-5-3').waitFor();
  assert.equal(await page.locator('.katex-error').count(), 0);
  assert.deepEqual(errors, []);
  console.log('PASS five chapters, mobile routes, spectrum and level-set controls, searchable review, persistent timer session, grading and practice');
} finally { await browser.close(); }
