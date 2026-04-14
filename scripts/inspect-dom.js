const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://demoqa.com/books');
  console.log('URL:', page.url());
  console.log('main-header count', await page.locator('.main-header').count());
  console.log('h1 text:', await page.locator('h1').first().innerText().catch(() => 'N/A'));
  console.log('table row count', await page.locator('div.rt-tbody .rt-tr-group').count());
  console.log('table body html snippet:', await page.locator('div.rt-tbody').first().innerHTML().catch(() => 'N/A'));
  console.log('search placeholder', await page.locator('#searchBox').getAttribute('placeholder'));
  console.log('book links count', await page.locator('a[href*="/books?book="]').count());
  await browser.close();
})();
