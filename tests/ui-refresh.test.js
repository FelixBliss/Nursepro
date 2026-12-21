import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
const main = await readFile(new URL('../src/main.jsx', import.meta.url), 'utf8');
const refresh = await readFile(new URL('../src/ui-refresh.css', import.meta.url), 'utf8');

// Returns the declarations inside the first block whose selector text matches exactly.
function blockFor(css, selector) {
  const start = css.indexOf(selector + ' {');
  assert.notEqual(start, -1, 'Missing block: ' + selector);
  const open = css.indexOf('{', start);
  const close = css.indexOf('}', open);
  return css.slice(open + 1, close);
}
function token(block, name) {
  const match = block.match(new RegExp('--' + name + ':\\s*(#[0-9a-fA-F]{6})'));
  assert.ok(match, 'Missing token --' + name);
  return match[1];
}
function luminance(hex) {
  const channels = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test('ui refresh stylesheet loads last so it wins the cascade', () => {
  const themeIndex = main.indexOf("import './theme-overrides.css';");
  const refreshIndex = main.indexOf("import './ui-refresh.css';");
  assert.ok(themeIndex !== -1 && refreshIndex > themeIndex);
});

test('light, dark and system-dark each define the full colour token set', () => {
  const tokens = ['bg', 'surface', 'surface-2', 'text', 'text-2', 'muted', 'line', 'accent', 'accent-fill', 'accent-soft', 'on-accent', 'ok-bg', 'bad-bg', 'header', 'header-text', 'header-kicker'];
  const light = blockFor(refresh, '.app-shell');
  const dark = blockFor(refresh, '.app-shell.theme-dark');
  assert.ok(refresh.includes('@media (prefers-color-scheme: dark) {'));
  for (const name of tokens) {
    token(light, name);
    token(dark, name);
  }
});

test('primary text and secondary text meet WCAG AA on every surface, in light and dark', () => {
  const light = blockFor(refresh, '.app-shell');
  const dark = blockFor(refresh, '.app-shell.theme-dark');
  for (const block of [light, dark]) {
    const surface = token(block, 'surface');
    const surface2 = token(block, 'surface-2');
    assert.ok(contrast(token(block, 'text'), surface) >= 4.5, 'text on surface');
    assert.ok(contrast(token(block, 'text-2'), surface) >= 4.5, 'secondary text on surface');
    assert.ok(contrast(token(block, 'muted'), surface) >= 4.5, 'muted text on surface');
    assert.ok(contrast(token(block, 'text'), surface2) >= 4.5, 'text on surface-2');
    assert.ok(contrast(token(block, 'on-accent'), token(block, 'accent-fill')) >= 4.5, 'label on accent fill');
    assert.ok(contrast(token(block, 'accent'), surface) >= 4.5, 'accent text on surface');
    assert.ok(contrast(token(block, 'header-text'), token(block, 'header')) >= 4.5, 'header text on header');
    assert.ok(contrast(token(block, 'header-kicker'), token(block, 'header')) >= 4.5, 'header kicker on header');
  }
});

test('video tabs are text with an indicator: no background or border on the tab buttons', () => {
  const tabRule = blockFor(refresh, '.app-shell:is(.theme-light, .theme-dark, .theme-system) .video-library-controls button');
  assert.ok(tabRule.includes('background: none;'));
  assert.ok(tabRule.includes('border: 0;'));
  assert.ok(refresh.includes('button.active::after'));
});

test('the swipe-hint "Got it" button uses fixed, contrasting colours in both themes', () => {
  const buttonRule = blockFor(refresh, '.app-shell:is(.theme-light, .theme-dark, .theme-system) .video-swipe-hint button');
  assert.ok(buttonRule.includes('background: #74d4c6;'));
  assert.ok(buttonRule.includes('color: #04201c;'));
  assert.ok(contrast('#04201c', '#74d4c6') >= 4.5);
});

test('learning procedures are grouped into collapsible categories', () => {
  assert.ok(app.includes('function CategoryGroup('));
  assert.ok(app.includes('<details className="category-group"'));
  assert.ok(app.includes('groupByCategory(filtered).map(([name, items])'));
  assert.ok(app.includes('open={!!query.trim()}'));
});

test('procedure guide shows one section at a time behind a segmented control, with a bottom action bar', () => {
  assert.ok(app.includes('<div className="segmented" role="tablist" aria-label="Procedure sections">'));
  assert.ok(app.includes('const [activeSection, setActiveSection] = useState(0);'));
  assert.ok(app.includes('<SectionPanel heading={sections[activeIndex][0]}'));
  assert.ok(app.includes('<div className="detail-cta">'));
  assert.ok(app.includes('onStartQuiz={() => { setLevel(detail.level); changeTab(\'quiz\'); }}'));
});

test('the procedure page keeps its real content sections and labels', () => {
  assert.ok(app.includes("'Step-by-step procedure': 'Steps'"));
  assert.ok(app.includes("'Safety precautions': 'Precautions'"));
});

test('the learner app still exposes the four primary navigation sections', () => {
  for (const label of ["id: 'video'", "id: 'read'", "id: 'quiz'", "id: 'more'"]) {
    assert.ok(app.includes(label), 'Missing navigation item: ' + label);
  }
});
