import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const out = 'C:/Projects/checkers-ai/docs/image';

// 1: Home page
await page.goto('http://localhost:3456');
await page.waitForTimeout(2000);
await page.screenshot({ path: `${out}/01-home.png` });
console.log('01-home done');

// 2: Click Russian → mode select
await page.click('button:has-text("Русские шашки")');
await page.waitForTimeout(1000);
await page.screenshot({ path: `${out}/02-mode-select.png` });
console.log('02-mode-select done');

// 3: AI mode → board
await page.click('button:has-text("Против AI")');
await page.waitForTimeout(2500);
await page.screenshot({ path: `${out}/03-game-ai-board.png` });
console.log('03-game-ai-board done');

// 4: Select a piece — find a clickable board cell with a piece
// Board cells are inside a div with grid style; pieces render inside cells
const boardGrid = page.locator('.grid').first();
const boardCells = boardGrid.locator(':scope > div');
const cellCount = await boardCells.count();
console.log(`Board cells: ${cellCount}`);

// Find cells that have pieces (inner div with rounded-full = piece)
let selected = false;
for (let i = 0; i < cellCount; i++) {
  const cell = boardCells.nth(i);
  const hasPiece = await cell.locator('div.rounded-full').count();
  if (hasPiece > 0) {
    await cell.click();
    await page.waitForTimeout(500);
    // Check if valid move dots appeared
    const dots = await boardGrid.locator('.bg-green-400\\/60').count();
    if (dots > 0) {
      await page.screenshot({ path: `${out}/04-piece-selected.png` });
      console.log('04-piece-selected done');
      selected = true;

      // Click a valid target (green dot cell)
      const target = boardGrid.locator('.bg-green-400\\/60').first().locator('..');
      await target.click();
      await page.waitForTimeout(2000);
      await page.screenshot({ path: `${out}/05-after-move.png` });
      console.log('05-after-move done');
      break;
    }
  }
}
if (!selected) console.log('Could not select a piece with valid moves');

// 6: Back to home → all variants
await page.click('button:has-text("← К выбору варианта")');
await page.waitForTimeout(1500);
await page.screenshot({ path: `${out}/06-home-all-variants.png` });
console.log('06-home-all-variants done');

// 7: Spanish → AI
await page.click('button:has-text("Испанские шашки")');
await page.waitForTimeout(500);
await page.click('button:has-text("Против AI")');
await page.waitForTimeout(2500);
await page.screenshot({ path: `${out}/07-spanish-ai.png` });
console.log('07-spanish-ai done');

// 8: PvP mode — go back and try 2 players
await page.click('button:has-text("← К выбору варианта")');
await page.waitForTimeout(1000);
await page.click('button:has-text("Английские шашки")');
await page.waitForTimeout(500);
await page.click('button:has-text("Два игрока")');
await page.waitForTimeout(1500);
await page.screenshot({ path: `${out}/08-english-pvp.png` });
console.log('08-english-pvp done');

await browser.close();
console.log('ALL DONE');
