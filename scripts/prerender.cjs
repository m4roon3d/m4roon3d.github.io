'use strict';
// Writes a static copy of the project grid into index.html so search engines,
// link previews and visitors without JavaScript still see every project.
// The live page replaces it on load. Also cache-busts project-metadata.js.
//   node scripts/prerender.cjs          update index.html
//   node scripts/prerender.cjs --check  fail if index.html is out of date
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
const metadata = fs.readFileSync(path.join(root, 'project-metadata.js'), 'utf8');
const context = { window: {} };
vm.runInNewContext(metadata, context);
const { details, profile = {}, visibility = { hidden: [] } } = context.window.PORTFOLIO_PROJECTS;
const hidden = new Set(visibility.hidden || []);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const tiles = Object.entries(details)
  .filter(([name]) => !hidden.has(name))
  .sort((a, b) => (b[1].repoId || 0) - (a[1].repoId || 0))
  .map(([name, d]) => {
    const links = (d.links || []).map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`);
    if (!d.private) links.push(`<a href="https://github.com/m4roon3d/${esc(name)}">GitHub repo</a>`);
    return `<article class="tile"><div class="tiletop"><span class="kind">${esc((d.kind || 'Software').toUpperCase())}</span></div>` +
      `<h3>${esc(name.replace(/[-_]/g, ' '))}</h3><p>${esc(d.description)}</p>` +
      `<div class="tilefoot"><span class="mini">${esc((d.stack || []).slice(0, 3).join(' / '))}</span></div>` +
      (links.length ? `<p class="mini">${links.join(' · ')}</p>` : '') + `</article>`;
  }).join('\n');

const contact = [['LinkedIn', profile.linkedin], ['Email', profile.email && 'mailto:' + profile.email], ['Résumé', profile.resume], ['GitHub', profile.github || 'https://github.com/m4roon3d']]
  .filter(x => x[1])
  .map(([label, url]) => url.startsWith('mailto:') ? `<a href="${esc(url)}">${esc(label)} →</a>` : `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`)
  .join('');
const version = crypto.createHash('sha256').update(metadata).digest('hex').slice(0, 10);
const html = fs.readFileSync(htmlPath, 'utf8');
const next = html
  .replace(/<!--prerender:start-->[\s\S]*?<!--prerender:end-->/, `<!--prerender:start-->\n${tiles}\n<!--prerender:end-->`)
  .replace(/<!--contact:start-->[\s\S]*?<!--contact:end-->/, `<!--contact:start-->${contact}<!--contact:end-->`)
  .replace(/project-metadata\.js\?v=[^"]*/, `project-metadata.js?v=${version}`);

if (process.argv.includes('--check')) {
  if (next !== html) { console.error('index.html is out of date: run node scripts/prerender.cjs'); process.exit(1); }
  console.log('Prerendered project grid is up to date.');
} else {
  fs.writeFileSync(htmlPath, next);
  console.log(`Prerendered ${Object.keys(details).length - hidden.size} projects (metadata v=${version}).`);
}
