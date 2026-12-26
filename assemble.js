const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = __dirname;
const dataJs = fs.readFileSync(path.join(dir, 'src/data.js'), 'utf8');

function buildPage(tplPath, cssHref, cssPath, appSrc, appPath, outNames) {
  const tpl = fs.readFileSync(path.join(dir, tplPath), 'utf8');
  const css = fs.readFileSync(path.join(dir, cssPath), 'utf8');
  const appJs = fs.readFileSync(path.join(dir, appPath), 'utf8');
  let out = tpl
    .replace(`<link rel="stylesheet" href="${cssHref}">`, () => `<style>\n${css.trim()}\n</style>`)
    .replace('<script src="src/data.js"></script>', () => `<script>\n${dataJs.trim()}\n</script>`)
    .replace(`<script src="${appSrc}"></script>`, () => `<script>\n${appJs.trim()}\n</script>`)
    .replace('<head>', '<head>\n<!-- Standalone single-file build: zero external runtime dependencies. -->');
  for (const name of outNames) fs.writeFileSync(path.join(dir, name), out, 'utf8');
  return { bytes: Buffer.byteLength(out), cssBytes: Buffer.byteLength(css), appBytes: Buffer.byteLength(appJs) };
}

const desk = buildPage('src/index-template.html', 'src/styles.css', 'src/styles.css', 'src/app.js', 'src/app.js', ['index.html', 'store-concept.html']);
const mob = buildPage('src/mobile-template.html', 'src/mobile.css', 'src/mobile.css', 'src/mobile.js', 'src/mobile.js', ['mobile.html']);

// Export single-source-of-truth JSON directly from src/data.js
const sandbox = { window: {} };
vm.runInNewContext(dataJs, sandbox);
fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
fs.writeFileSync(path.join(dir, 'data/editions.json'), JSON.stringify(sandbox.window.WE_DATA, null, 2) + '\n', 'utf8');

console.log(`index.html: ${desk.bytes} B (${(desk.bytes / 1024).toFixed(1)} KiB) | css: ${desk.cssBytes} B | app: ${desk.appBytes} B`);
console.log(`mobile.html: ${mob.bytes} B (${(mob.bytes / 1024).toFixed(1)} KiB) | css: ${mob.cssBytes} B | app: ${mob.appBytes} B`);
console.log(`data: ${Buffer.byteLength(dataJs)} B | editions: ${Object.keys(sandbox.window.WE_DATA.editions).length}`);
