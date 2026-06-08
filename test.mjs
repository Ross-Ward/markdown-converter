import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('./core.js');
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error('  FAIL: ' + n); } };
const approx = (a, b) => Math.abs(a - b) < 1e-9;

const h=C.toHtml('# Title\n\nHello **world**'); ok('h1', h.includes('<h1>Title</h1>')); ok('strong', h.includes('<strong>world</strong>'));

if (fails) { console.error('text-productivity/markdown-converter: ' + fails + ' failed'); process.exit(1); }
else console.log('text-productivity/markdown-converter: ok');
