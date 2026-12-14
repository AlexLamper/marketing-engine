// node engine/cli/promo-stills.mjs <name>   (PROJECT env): stills of projects/<id>/promo/<name>.html
import '../env.mjs';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { project } from '../project.mjs';
import { launch } from '../render/render.mjs';
import { promoStills } from '../promo/render.mjs';

const name = process.argv[2] || '';
const html = join(project().paths.base ?? join(project().paths.content, '..'), 'promo', `${name}.html`);
if (!/^[a-z0-9-]+$/.test(name) || !existsSync(html)) { console.error(`No promo source "${name}"`); process.exit(1); }
mkdirSync(project().paths.context, { recursive: true });
const out = join(project().paths.context, `${name}-stills.jpg`);
const browser = await launch();
try { const r = await promoStills(browser, html, out); console.log(`${out}\n${r.seconds} s, moments: ${r.at.join(', ')}`); }
finally { await browser.close(); }
