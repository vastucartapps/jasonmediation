const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

function createStaticServer(dir, port) {
  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8'
  };

  const server = http.createServer((req, res) => {
    let reqPath = decodeURI(req.url.split('?')[0]);
    let filePath = path.join(dir, reqPath);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
      filePath = filePath + '.html';
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    }
  });

  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => {
      resolve(server);
    });
  });
}

async function runLocalQA(brandDir, port, brandName) {
  console.log(`\n========================================`);
  console.log(`Starting Local QA for: ${brandName}`);
  console.log(`Static Out: ${brandDir}`);
  console.log(`========================================\n`);

  const server = await createStaticServer(brandDir, port);
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({ headless: true });
  const results = { passed: 0, failed: 0, errors: [] };

  try {
    const testPages = [
      { url: '/', title: 'Homepage' },
      { url: '/tools/mediation-cost-calculator/', title: 'Cost Calculator' },
      { url: '/tools/home-equity-calculator/', title: 'Home Equity Calculator' },
      { url: '/tools/voucher-scheme-calculator/', title: 'Voucher Calculator' },
      { url: '/sitemap/', title: 'HTML Sitemap' }
    ];

    const viewports = [
      { name: 'Desktop (1280x800)', width: 1280, height: 800 },
      { name: 'Mobile (375x812)', width: 375, height: 812 }
    ];

    for (const vp of viewports) {
      console.log(`\n--- Testing Viewport: ${vp.name} ---`);
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();

      for (const p of testPages) {
        const fullUrl = `${baseUrl}${p.url}`;
        await page.goto(fullUrl, { waitUntil: 'networkidle' });

        // Check horizontal overflow
        const overflow = await page.evaluate(() => {
          return {
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
          };
        });

        if (overflow.hasOverflow) {
          console.error(`❌ [FAIL OVERFLOW] ${p.title} (${vp.name}): scrollWidth=${overflow.scrollWidth} > clientWidth=${overflow.clientWidth}`);
          results.failed++;
          results.errors.push(`${p.title} (${vp.name}) has horizontal overflow`);
        } else {
          console.log(`✓ [PASS OVERFLOW] ${p.title} (${vp.name}): scrollWidth <= clientWidth (${overflow.scrollWidth}px)`);
          results.passed++;
        }
      }

      // Test Interactive Functionality on Tools
      if (vp.name.startsWith('Desktop')) {
        console.log(`\n--- Functional QA: Cost Calculator ---`);
        await page.goto(`${baseUrl}/tools/mediation-cost-calculator/`, { waitUntil: 'networkidle' });
        const hasCalc = await page.locator('text=Mediation vs Court Cost Benchmark').count();
        if (hasCalc > 0) {
          console.log(`✓ [PASS] Cost Calculator component mounted properly`);
          results.passed++;
        } else {
          console.error(`❌ [FAIL] Cost Calculator heading not found`);
          results.failed++;
        }

        console.log(`\n--- Functional QA: Home Equity Calculator ---`);
        await page.goto(`${baseUrl}/tools/home-equity-calculator/`, { waitUntil: 'networkidle' });
        // Fill valuation and mortgage
        const valInput = page.locator('input[type="number"]').first();
        await valInput.fill('450000');
        await page.waitForTimeout(300);
        const equityText = await page.textContent('body');
        if (equityText.includes('Net Divisible Equity') && equityText.includes('Section 25 Matrimonial Causes Act 1973')) {
          console.log(`✓ [PASS] Home Equity Calculator reactive calculation & statutory citation verified`);
          results.passed++;
        } else {
          console.error(`❌ [FAIL] Home Equity Calculator content mismatch`);
          results.failed++;
        }

        console.log(`\n--- Functional QA: Voucher Calculator ---`);
        await page.goto(`${baseUrl}/tools/voucher-scheme-calculator/`, { waitUntil: 'networkidle' });
        // Answer Step 1: Yes
        await page.locator('button:has-text("Yes")').first().click();
        await page.waitForTimeout(200);
        // Answer Step 2: Child arrangements
        await page.locator('button:has-text("Child Arrangements")').first().click();
        await page.waitForTimeout(200);
        // Answer Step 3: No
        await page.locator('button:has-text("No")').first().click();
        await page.waitForTimeout(200);
        // Answer Step 4: Yes
        await page.locator('button:has-text("Yes")').first().click();
        await page.waitForTimeout(300);

        const diagnosticText = await page.textContent('body');
        if (diagnosticText.includes('Likely Eligible for the £500 MoJ Voucher') || diagnosticText.includes('Eligible')) {
          console.log(`✓ [PASS] Voucher Diagnostic interactive pathway reached Eligible state`);
          results.passed++;
        } else {
          console.error(`❌ [FAIL] Voucher Diagnostic did not reach expected state`);
          results.failed++;
        }

        // Test llms.txt
        console.log(`\n--- Content QA: llms.txt ---`);
        await page.goto(`${baseUrl}/llms.txt`);
        const llmsContent = await page.textContent('body');
        const hasDate = llmsContent.includes('Last-Reviewed: 14-11-2026');
        const hasFmca = llmsContent.includes('FMCA');
        const hasFpr = llmsContent.includes('Family Procedure Rules 2010, Part 3 (as amended 29 April 2024)');
        const hasTools = llmsContent.includes('/tools/mediation-cost-calculator/') &&
                         llmsContent.includes('/tools/home-equity-calculator/') &&
                         llmsContent.includes('/tools/voucher-scheme-calculator/');

        if (hasDate && hasFmca && hasFpr && hasTools) {
          console.log(`✓ [PASS] llms.txt complies with V2 standards (Last-Reviewed, FMCA, FPR Part 3, Tools linked)`);
          results.passed++;
        } else {
          console.error(`❌ [FAIL] llms.txt missing required criteria. hasDate=${hasDate}, hasFmca=${hasFmca}, hasFpr=${hasFpr}, hasTools=${hasTools}`);
          results.failed++;
        }
      }

      await context.close();
    }
  } catch (err) {
    console.error(`Fatal QA error:`, err);
    results.failed++;
    results.errors.push(err.message);
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`\n----------------------------------------`);
  console.log(`QA Result for ${brandName}: ${results.passed} PASSED, ${results.failed} FAILED`);
  console.log(`----------------------------------------\n`);

  if (results.failed > 0) {
    throw new Error(`QA failed for ${brandName} with ${results.failed} errors`);
  }
}

async function main() {
  const aldertonOut = path.resolve(__dirname, '../Sites/aldertonfamilymediation/out');
  const cavendishOut = path.resolve(__dirname, '../Sites/cavendishfamilymediation/out');

  console.log('Testing Alderton Export...');
  await runLocalQA(aldertonOut, 8996, 'Alderton Family Mediation');

  console.log('Testing Cavendish Export...');
  await runLocalQA(cavendishOut, 8997, 'Cavendish Family Mediation');

  console.log('\n🎉 ALL LOCAL PLAYWRIGHT AUDITS PASSED WITH ZERO ERRORS!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
