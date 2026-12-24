const fs = require('node:fs');
const path = require('node:path');
const data = require('./catalog.cjs');
const read = (name) => fs.readFileSync(path.join(__dirname,name),'utf8');
const engine = read('matcher.cjs').replace(/\nmodule\.exports = .*;\s*$/, '');
const ui = read('ui.js');
const template = read('template.html');
const html = template
  .replace('/* ENGINE */', () => engine)
  .replace('/* CATALOG */', () => 'const data = ' + JSON.stringify(data).replace(/</g,'\\u003c') + ';')
  .replace('/* UI */', () => ui);
const target = process.argv[2] ?? path.join(__dirname,'index.html');
fs.writeFileSync(target,html);
