import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const boardPath = path.join(ROOT, 'board.html');
const clientPath = path.join(ROOT, 'client.js');

const boardHtml = fs.readFileSync(boardPath, 'utf8');
const clientJs = fs.readFileSync(clientPath, 'utf8');
const literal = JSON.stringify(boardHtml);

const updated = clientJs.replace(
  /const BOARD_HTML = ".*?";/s,
  () => `const BOARD_HTML = ${literal};`,
);

if (updated === clientJs) {
  console.log('client.js BOARD_HTML already up to date.');
} else {
  fs.writeFileSync(clientPath, updated, 'utf8');
  console.log(`Synced board.html (${boardHtml.length} chars) -> client.js`);
}
