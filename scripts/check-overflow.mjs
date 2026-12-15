import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const routes = ['/', '/chapter/2', '/chapter/2/practice', '/chapter/2/exam', '/chapter/3', '/chapter/3/practice', '/chapter/3/exam', '/contents', '/guide', '/practice', '/exam'];
const widths = [360, 390, 768, 1024, 1440];
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const route of routes) {
    await page.goto('http://127.0.0.1:5173' + route, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);
    const res = await page.evaluate(() => {
      const vw = window.innerWidth;
      const sw = document.documentElement.scrollWidth;
      const offenders = [];
      if (sw > vw + 1) {
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.right > vw + 2 && r.width > 20 && !el.closest('.book-figure-canvas') && !el.closest('.tex-display') && !el.closest('.katex-mathml')) {
            offenders.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), right: Math.round(r.right), w: Math.round(r.width) });
          }
        });
      }
      return { vw, sw, offenders: offenders.slice(0, 4) };
    });
    if (res.sw > res.vw + 1) console.log(`OVERFLOW ${route} @${width}: scrollWidth=${res.sw}`, JSON.stringify(res.offenders));
  }
  await page.close();
}
console.log('overflow check done');
await browser.close();
