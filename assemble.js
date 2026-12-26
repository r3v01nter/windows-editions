const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = __dirname;
const tpl = fs.readFileSync(path.join(dir, 'src/index-template.html'), 'utf8');
const css = fs.readFileSync(path.join(dir, 'src/styles.css'), 'utf8');
const dataJs = fs.readFileSync(path.join(dir, 'src/data.js'), 'utf8');
const appJs = fs.readFileSync(path.join(dir, 'src/app.js'), 'utf8');

let out = tpl
  .replace('<link rel="stylesheet" href="src/styles.css">', () => `<style>\n${css.trim()}\n</style>`)
  .replace('<script src="src/data.js"></script>', () => `<script>\n${dataJs.trim()}\n</script>`)
  .replace('<script src="src/app.js"></script>', () => `<script>\n${appJs.trim()}\n</script>`);

out = out.replace('<head>', '<head>\n<!-- Standalone single-file build: zero external runtime dependencies. -->');

fs.writeFileSync(path.join(dir, 'index.html'), out, 'utf8');
fs.writeFileSync(path.join(dir, 'store-concept.html'), out, 'utf8');

// Export single-source-of-truth JSON directly from src/data.js
const sandbox = { window: {} };
vm.runInNewContext(dataJs, sandbox);
fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
fs.writeFileSync(path.join(dir, 'data/editions.json'), JSON.stringify(sandbox.window.WE_DATA, null, 2) + '\n', 'utf8');

console.log(`index.html: ${Buffer.byteLength(out)} B (${(Buffer.byteLength(out) / 1024).toFixed(1)} KiB)`);
console.log(`css: ${Buffer.byteLength(css)} B | data: ${Buffer.byteLength(dataJs)} B | app: ${Buffer.byteLength(appJs)} B`);
console.log(`data/editions.json: ${Object.keys(sandbox.window.WE_DATA.editions).length} editions`);
