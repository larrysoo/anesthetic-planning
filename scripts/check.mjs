/* CI 檢查：HTML 可解析、版號一致、沒有病人識別資料。
   用法：node scripts/check.mjs */
import { readFileSync } from 'node:fs';

const fail = [];
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

/* 1. 版號一致 */
const vHtml = html.match(/>v(\d+\.\d+\.\d+) ·/)?.[1];
const vSw = sw.match(/const CACHE = '[a-z-]+v(\d+\.\d+\.\d+)'/)?.[1];
if (!vHtml) fail.push('index.html 標題列找不到 vX.Y.Z 版號');
if (!vSw) fail.push("sw.js 找不到 CACHE = '...vX.Y.Z'");
if (vHtml && vSw && vHtml !== vSw) fail.push(`版號不一致：index.html v${vHtml} vs sw.js v${vSw}`);

/* 2. 主要 script 的語法 */
const start = html.indexOf("{\n'use strict';");
const end = html.indexOf('</script>', start);
if (start < 0) fail.push('找不到主要 script 區塊');
else {
  try {
    new Function(html.slice(start, end));
  } catch (e) {
    fail.push('index.html 主要 script 語法錯誤：' + e.message);
  }
}

/* 3. manifest 可解析 */
try {
  JSON.parse(readFileSync(new URL('../manifest.webmanifest', import.meta.url), 'utf8'));
} catch (e) {
  fail.push('manifest.webmanifest 不是合法 JSON：' + e.message);
}

/* 4. 不得出現病歷號或身分證字號格式（repo 是公開的） */
for (const [label, re] of [
  ['身分證字號', /\b[A-Z][12]\d{8}\b/],
  ['病歷號樣式', /\b(?:chart|mrn|病歷號)\s*[:：]?\s*\d{6,}/i],
]) if (re.test(html)) fail.push(`index.html 疑似含有${label}`);

if (fail.length) {
  console.error('FAIL\n' + fail.map(f => ' - ' + f).join('\n'));
  process.exit(1);
}
console.log(`OK — v${vHtml}，語法、manifest 與個資格式檢查通過`);
