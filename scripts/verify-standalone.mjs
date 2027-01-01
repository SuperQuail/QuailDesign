import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const artifact = path.resolve('artifacts/NeoDesign-Showcase.html');
if (!existsSync(artifact)) throw new Error('Build the showcase first: pnpm build');
const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const executablePath = candidates.find((candidate) => existsSync(candidate));
if (!executablePath) throw new Error('No local Chrome/Edge found. Set CHROME_PATH to a Chromium executable.');

const passed = [];
function ok(condition, label) {
  if (!condition) throw new Error('FAILED: ' + label);
  passed.push(label);
  console.log('  ok  ' + label);
}
const attachIssues = (page, issues) => {
  page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') issues.push('console.' + msg.type() + ': ' + msg.text()); });
  page.on('pageerror', (err) => issues.push('pageerror: ' + err.message));
  page.on('requestfailed', (req) => issues.push('requestfailed: ' + req.url()));
};
const scrollToSection = async (page, id) => {
  await page.evaluate((sectionId) => { const el = document.getElementById(sectionId); if (!el) return; const header = document.querySelector('.hud-topbar'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + Math.min(0, -(header ? header.getBoundingClientRect().height : 64) - 12)); }, id);
  await page.waitForTimeout(350);
};

const browser = await chromium.launch({ executablePath, headless: true });
try {
  const info = await stat(artifact);
  ok(info.size > 500_000, 'standalone artifact exists (' + Math.round(info.size / 1024) + ' KB)');
  const url = pathToFileURL(artifact).href;
  const issues = [];
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  attachIssues(page, issues);
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  let state = await page.evaluate(() => ({ title: document.title, theme: document.documentElement.dataset.neoTheme, font: document.fonts.check('16px "Geist Mono Variable"'), buttons: [...document.querySelectorAll('.theme-btn')].map((b) => b.textContent.trim()), groups: [...document.querySelectorAll('.theme-group__label')].map((b) => b.textContent.trim()), sections: [...document.querySelectorAll('.catalog-section')].length, width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  ok(state.theme === 'mono' && state.font && state.title === 'NeoDesign Components — Mono', 'loads offline with Geist Mono and default mono theme');
  ok(state.buttons.length === 6 && state.sections === 7, 'renders the registered theme deck and all seven component sections');
  ok(state.groups.join(' / ') === 'NeoDesign HUD / NeoBot / Minimal', 'groups the theme deck into named families');
  ok(state.width === state.viewport, 'desktop layout has no horizontal overflow');

  const expected = {
    mono: { accent: '#f2f2f2', name: 'Mono', ok: '#6fe79f' },
    sodium: { accent: '#fcb52c', name: 'Sodium', ok: '#6fe79f' },
    ion: { accent: '#63e7d4', name: 'Ion', ok: '#6fe79f' },
    ember: { accent: '#ff7c49', name: 'Ember', ok: '#6fe79f' },
    neobot: { accent: '#0369a1', name: 'NeoBot', ok: '#2c7552' },
    minimal: { accent: '#111111', name: 'Minimal', ok: '#2e6b4f' },
  };
  for (const [id, meta] of Object.entries(expected)) {
    await page.locator('.theme-btn', { hasText: new RegExp(id, 'i') }).click();
    await page.waitForTimeout(320);
    state = await page.evaluate(() => ({ theme: document.documentElement.dataset.neoTheme, title: document.title, rootAccent: getComputedStyle(document.documentElement).getPropertyValue('--neo-accent').trim(), primaryBg: getComputedStyle(document.querySelector('.ant-btn-color-primary.ant-btn-variant-solid')).backgroundColor, okSignal: getComputedStyle(document.documentElement).getPropertyValue('--neo-ok').trim(), pressed: [...document.querySelectorAll('.theme-btn[aria-pressed=true]')].map((b) => b.textContent.trim()) }));
    const [r, g, b] = meta.accent.match(/\w\w/g).map((part) => parseInt(part, 16));
    ok(state.theme === id && state.rootAccent === meta.accent && state.title.endsWith('— ' + meta.name), 'theme button switches to ' + id);
    ok(state.primaryBg === 'rgb(' + [r, g, b].join(', ') + ')', id + ' drives real Ant Design primary tokens');
    ok(state.okSignal === meta.ok && state.pressed.length === 1, id + ' keeps status signals semantic and picker state exclusive');
  }

  await page.keyboard.press(']');
  await page.waitForTimeout(200);
  ok((await page.evaluate(() => document.documentElement.dataset.neoTheme)) === 'mono', '] cycles theme with the keyboard');
  await page.keyboard.press('3');
  await page.waitForTimeout(200);
  ok((await page.evaluate(() => document.documentElement.dataset.neoTheme)) === 'ion', 'number keys select a theme directly');
  const callsign = page.getByPlaceholder('e.g. Northstar');
  await callsign.fill('Nova');
  await callsign.press('2');
  await page.waitForTimeout(150);
  ok((await page.evaluate(() => document.documentElement.dataset.neoTheme)) === 'ion', 'typing a shortcut inside an input does not switch theme');
  await callsign.fill('');
  await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); });
  await page.keyboard.press('1');
  await page.waitForTimeout(200);
  ok((await page.evaluate(() => document.documentElement.dataset.neoTheme)) === 'mono', 'keyboard shortcuts resume after leaving the input');

  await scrollToSection(page, 'buttons');
  const secondary = page.locator('.btn-row .ant-btn').filter({ hasText: /^Secondary$/ });
  await secondary.hover();
  await page.waitForTimeout(250);
  let visual = await page.evaluate(() => { const b = [...document.querySelectorAll('.btn-row .ant-btn')].find((x) => x.textContent.trim() === 'Secondary'); const s = getComputedStyle(b, '::after'); return { opacity: s.opacity, inset: s.inset, bg: getComputedStyle(b).backgroundColor }; });
  ok(visual.opacity === '1' && visual.inset === '-4px' && visual.bg === 'rgb(22, 22, 22)', 'hover reveals the reticle brackets and surfaces the button');
  await secondary.focus();
  await page.mouse.move(20, 20);
  await page.waitForTimeout(250);
  visual = await page.evaluate(() => { const b = document.activeElement; const s = getComputedStyle(b, '::after'); return { text: b.textContent.trim(), focusVisible: b.matches(':focus-visible'), opacity: s.opacity, outline: getComputedStyle(b).outlineStyle }; });
  ok(visual.text === 'Secondary' && visual.focusVisible && visual.opacity === '1' && visual.outline === 'none', 'keyboard focus gets lock-on brackets instead of a default outline');

  await scrollToSection(page, 'tabs');
  await page.locator('.tabs-stage .ant-tabs-tab').filter({ hasText: 'Crew' }).click();
  await page.waitForTimeout(800);
  state = await page.evaluate(() => ({ active: document.querySelector('.tabs-stage .ant-tabs-tab-active')?.textContent, text: document.querySelector('.tabs-stage .ant-tabs-body')?.innerText }));
  ok(state.active === 'Crew' && Boolean(state.text && state.text.includes('Twelve operators on watch')), 'tabs switch panels and track the active channel');

  await scrollToSection(page, 'feedback');
  await page.locator('.actions-row .ant-btn').filter({ hasText: 'Open menu' }).click();
  await page.waitForTimeout(450);
  state = await page.evaluate(() => { const m = document.querySelector('.ant-dropdown-menu'); const items = [...document.querySelectorAll('.ant-dropdown-menu-item')]; return { bg: m ? getComputedStyle(m).backgroundColor : null, items: items.map((i) => ({ text: i.textContent, color: getComputedStyle(i).color })), disabled: items[2]?.className.includes('disabled'), dangerColor: items[3] ? getComputedStyle(items[3]).color : null }; });
  ok(state.bg === 'rgb(15, 15, 15)' && state.items.length === 4 && state.disabled && state.dangerColor === 'rgb(255, 107, 99)', 'portal dropdown inherits HUD surface and danger/disabled styles');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);

  await page.locator('.actions-row .ant-btn').filter({ hasText: 'Hover hint' }).hover();
  await page.waitForTimeout(650);
  state = await page.evaluate(() => { const tip = document.querySelector('.ant-tooltip-container'); return { text: tip?.textContent, bg: tip ? getComputedStyle(tip).backgroundColor : null, border: tip ? getComputedStyle(tip).borderColor : null }; });
  ok(Boolean(state.text?.includes('Vector lock')) && state.bg === 'rgb(24, 24, 24)' && state.border === 'rgb(105, 105, 105)', 'tooltip portal uses the dark HUD card skin');
  await page.mouse.move(20, 500);
  await page.waitForTimeout(250);

  await scrollToSection(page, 'forms');
  await page.locator('.nd-form .ant-select').click();
  await page.waitForTimeout(450);
  visual = await page.evaluate(() => { const d = document.querySelector('.ant-select-dropdown'); return { bg: d ? getComputedStyle(d).backgroundColor : null, radius: d ? getComputedStyle(d).borderRadius : null }; });
  ok(visual.bg === 'rgb(15, 15, 15)' && visual.radius.startsWith('5px 0px'), 'select dropdown inherits the HUD surface and bevel');
  await page.getByTitle('Sagitta').first().click();
  await page.waitForTimeout(350);
  ok((await page.evaluate(() => document.querySelector('.nd-form .ant-select')?.textContent ?? '')).includes('Sagitta'), 'select option click updates the field');

  await page.locator('.form-actions .ant-btn').click();
  await page.waitForTimeout(500);
  state = await page.evaluate(() => { const item = document.querySelector('.ant-form-item-has-error'); const wrapper = item?.querySelector('.ant-input-affix-wrapper'); return { found: Boolean(item), error: item?.querySelector('.ant-form-item-explain-error')?.textContent, border: wrapper ? getComputedStyle(wrapper).borderColor : null }; });
  ok(state.found && state.error === 'Enter a callsign' && state.border === 'rgb(255, 83, 75)', 'required validation shows signal-red border and message');
  await callsign.fill('Northstar');
  await page.waitForTimeout(180);
  await page.locator('.form-actions .ant-btn').click();
  await page.waitForTimeout(650);
  state = await page.evaluate(() => [...document.querySelectorAll('.ant-message-notice-wrapper')].map((m) => m.textContent));
  ok(state.some((text) => text.includes('Callsign registered — Northstar')), 'valid submit resolves through the form and emits a portal toast');
  await page.waitForTimeout(3600);

  await scrollToSection(page, 'feedback');
  await page.locator('.actions-row .ant-btn').filter({ hasText: 'Abandon mission' }).click();
  await page.waitForTimeout(650);
  state = await page.evaluate(() => { const c = document.querySelector('.ant-modal-container'); return { found: Boolean(c), bg: c ? getComputedStyle(c).backgroundColor : null, radius: c ? getComputedStyle(c).borderRadius : null, border: c ? getComputedStyle(c).borderColor : null, title: document.querySelector('.ant-modal-title')?.textContent, dangerousBg: getComputedStyle(document.querySelector('.nd-modal-actions .ant-btn-dangerous')).backgroundColor }; });
  ok(state.found && state.bg === 'rgb(12, 12, 12)' && state.radius.startsWith('16px 0px') && state.border === 'rgb(105, 105, 105)' && state.title === 'Abandon this mission?' && state.dangerousBg === 'rgb(255, 83, 75)', 'modal container gets chamfer, hairline border and danger action');
  await page.locator('.nd-modal-actions .ant-btn').filter({ hasText: 'Keep flying' }).click();
  await page.waitForTimeout(600);
  ok((await page.evaluate(() => [...document.querySelectorAll('.ant-modal')].every((m) => getComputedStyle(m).display === 'none' || m.getBoundingClientRect().width === 0))), 'modal closes from its secondary action');

  for (const text of ['Success toast', 'Warning toast', 'Danger toast']) { await page.locator('.actions-row .ant-btn').filter({ hasText: text }).click(); await page.waitForTimeout(220); }
  await page.waitForTimeout(400);
  state = await page.evaluate(() => [...document.querySelectorAll('.ant-message-notice-wrapper')].map((m) => ({ cls: m.className, text: m.textContent, bg: getComputedStyle(m).backgroundColor, radius: getComputedStyle(m).borderRadius })));
  ok(state.length === 3 && state.every((m) => m.bg === 'rgb(16, 16, 16)' && m.radius.startsWith('4px 0px')) && ['success', 'warning', 'error'].every((type) => state.some((m) => m.cls.includes(type))), 'success / warning / error toasts stack below the top bar with status marks');

  await scrollToSection(page, 'telemetry');
  const firstBefore = await page.locator('.nd-table tr.ant-table-row').first().textContent();
  await page.locator('.telemetry-footer .ant-pagination-item-2').click();
  await page.waitForTimeout(350);
  const firstAfter = await page.locator('.nd-table tr.ant-table-row').first().textContent();
  const caption = await page.locator('.telemetry-caption').textContent();
  ok(Boolean(firstBefore?.includes('Reactor core')) && Boolean(firstAfter?.includes('Coolant loop')) && Boolean(caption?.includes('PAGE 02/04')), 'pagination swaps the table page and updates the log index');
  ok((await page.locator('.nd-table tr.ant-table-row').count()) === 5, 'table shows five rows per page');

  ok(issues.length === 0, 'no console errors, page errors, or failed requests during desktop checks' + (issues.length ? ': ' + issues.join(' | ') : ''));

  // Mobile pass: layout stays inside the viewport and the theme deck remains usable.
  const mobileIssues = [];
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  attachIssues(mobile, mobileIssues);
  await mobile.goto(url + '?theme=mono', { waitUntil: 'load' });
  await mobile.evaluate(() => document.fonts.ready);
  await mobile.waitForTimeout(500);
  state = await mobile.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth, buttons: document.querySelectorAll('.theme-btn').length, titleRight: Math.max(...[...document.querySelectorAll('.hero__title')].map((el) => el.getBoundingClientRect().right)), switchVisible: document.querySelector('.theme-switch')?.getBoundingClientRect().width > 0 }));
  ok(state.width === state.viewport && state.buttons === 6 && state.titleRight <= state.viewport && state.switchVisible, '390px viewport fits without horizontal overflow and keeps the theme deck visible');
  await mobile.locator('.theme-btn', { hasText: /ion/i }).click();
  await mobile.waitForTimeout(320);
  state = await mobile.evaluate(() => ({ theme: document.documentElement.dataset.neoTheme, primaryBg: getComputedStyle(document.querySelector('.ant-btn-color-primary.ant-btn-variant-solid')).backgroundColor }));
  ok(state.theme === 'ion' && state.primaryBg === 'rgb(99, 231, 212)', 'mobile theme switching updates both CSS vars and Ant Design tokens');
  ok(mobileIssues.length === 0, 'no console errors, page errors, or failed requests during mobile checks' + (mobileIssues.length ? ': ' + mobileIssues.join(' | ') : ''));

  // Reduced motion: the orbit sweep and pulse must stop.
  const reducedContext = await browser.newContext({ viewport: { width: 1024, height: 768 }, reducedMotion: 'reduce' });
  const reduced = await reducedContext.newPage();
  await reduced.goto(url, { waitUntil: 'load' });
  await reduced.evaluate(() => document.fonts.ready);
  await reduced.waitForTimeout(250);
  state = await reduced.evaluate(() => ({ sweep: getComputedStyle(document.querySelector('.signal-core__sweep')).animationName, pulse: getComputedStyle(document.querySelector('.hero__instrument-pulse i')).animationName }));
  ok(state.sweep === 'none' && state.pulse === 'none', 'prefers-reduced-motion freezes decorative animation');
  await reducedContext.close();

  console.log('\nVerified ' + passed.length + ' checks against ' + path.basename(artifact) + ' offline.');
} finally {
  await browser.close();
}
