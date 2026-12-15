import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const routes = ['/', '/chapter/2', '/chapter/2/practice', '/chapter/2/exam', '/chapter/3', '/chapter/3/practice', '/chapter/3/exam', '/contents', '/guide', '/practice', '/exam'];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
for (const route of routes) {
  await page.goto('http://127.0.0.1:5173' + route, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const res = await page.evaluate(() => {
    const issues = [];
    document.querySelectorAll('button').forEach((el) => {
      const name = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '').trim();
      if (!name) issues.push('button without name: ' + el.outerHTML.slice(0, 120));
    });
    document.querySelectorAll('input, textarea, select').forEach((el) => {
      if (el.type === 'hidden') return;
      const id = el.getAttribute('id');
      const hasLabel = (id && document.querySelector(`label[for="${id}"]`)) || el.closest('label') || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby');
      if (!hasLabel) issues.push('input without label: ' + el.outerHTML.slice(0, 120));
    });
    document.querySelectorAll('svg[role="img"]').forEach((el) => {
      if (!el.querySelector('title') && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')) issues.push('svg img without title');
    });
    document.querySelectorAll('h1').forEach((el) => { if (el.innerText.trim() === '') issues.push('empty h1'); });
    const h1s = document.querySelectorAll('h1').length;
    if (h1s !== 1) issues.push(`h1 count = ${h1s}`);
    return issues;
  });
  console.log(route, res.length ? res : 'OK');
}
await browser.close();
