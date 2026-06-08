#!/usr/bin/env node
/* FOUNDRY-BUILT · Markdown to HTML — terminal surface. Zero deps.
     node cli.js README.md            # -> HTML on stdout
     node cli.js README.md -o out.html
     cat doc.md | node cli.js */
const fs = require("fs");
const core = require("./core.js");
const a = process.argv.slice(2);
const oi = a.indexOf("-o"); const out = oi >= 0 ? a[oi + 1] : null;
const file = a.find((x, i) => x !== "-o" && i !== oi + 1 && !x.startsWith("-"));
const md = file ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
const html = core.toHtml(md);
if (out) { fs.writeFileSync(out, html); console.error("Wrote " + out); }
else process.stdout.write(html + "\n");
