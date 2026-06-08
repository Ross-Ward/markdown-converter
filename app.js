/* FOUNDRY-BUILT · Markdown to HTML / PDF — Foundry Tools (web). Uses MarkdownCore.
   Live preview, copy HTML, download .html, or print-to-PDF via the browser. */
(function () {
  "use strict";
  const { el, copy, download } = RW;
  const app = document.getElementById("app");
  const SAMPLE = "# Hello, Foundry\n\nThis is **bold**, *italic*, and `inline code`.\n\n- Private\n- Offline\n- Zero deps\n\n> Built from scratch.\n\n```js\nconst x = 42;\n```\n\n[Link](https://tools.rossward.dev)\n";

  function render() {
    app.replaceChildren(el("div.rw-card", null,
      el("div.rw-row", { style: { marginBottom: ".6rem" } },
        el("button.rw-btn.ghost", { onclick: () => copy(MarkdownCore.toHtml(ta().value)) }, "Copy HTML"),
        el("button.rw-btn.ghost", { onclick: dl }, "Download .html"),
        el("button.rw-btn.ghost", { onclick: pdf }, "Print / PDF")),
      el("div.rw-grid.cols-2", null,
        el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Markdown"),
          el("textarea", { id: "md", style: { minHeight: "360px" }, oninput: run })),
        el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Preview"),
          el("div", { id: "prev", style: { minHeight: "360px", overflow: "auto", padding: ".8rem", border: "1px solid var(--rw-line)", borderRadius: "9px", background: "var(--rw-paper)" } })))));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    ta().value = SAMPLE; run();
  }
  const ta = () => document.getElementById("md");
  function run() { document.getElementById("prev").innerHTML = MarkdownCore.toHtml(ta().value); }
  function dl() {
    const doc = `<!doctype html><meta charset="utf-8"><title>Document</title><body>${MarkdownCore.toHtml(ta().value)}`;
    download(doc, "document.html", "text/html");
  }
  function pdf() {
    const w = window.open("", "_blank");
    w.document.write(`<!doctype html><meta charset="utf-8"><title>Print</title><style>body{font:16px/1.6 system-ui;max-width:46rem;margin:2rem auto;padding:0 1rem}pre{background:#f4f4f4;padding:.8rem;border-radius:6px;overflow:auto}code{font-family:monospace}</style>${MarkdownCore.toHtml(ta().value)}`);
    w.document.close(); w.focus(); setTimeout(() => w.print(), 250);
  }
  render();
})();
