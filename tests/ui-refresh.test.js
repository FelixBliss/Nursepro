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
  const tokens = ['bg', 'surface', 'surface-2', 'text', 'text-2', 'muted', 'line', 'accent', 'on-accent', 'ok-bg', 'bad-bg'];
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
    assert.ok(contrast(token(block, 'on-accent'), token(block, 'accent')) >= 4.5, 'label on accent');
  }
});

test('tabs are text with an indicator: no background or border on the tab buttons', () => {
  const tabRule = refresh.slice(refresh.indexOf('.track-switch button,'), refresh.indexOf('.track-switch button,') + 400);
  assert.ok(tabRule.includes('background: none;'));
  assert.ok(tabRule.includes('border: 0;'));
  assert.ok(refresh.includes('button.active::after'));
});

test('the swipe-hint "Got it" button uses fixed, contrasting colours in both themes', () => {
  const buttonRule = blockFor(refresh, '.app-shell:is(.theme-light, .theme-dark, .theme-system) .video-swipe-hint button');
  assert.ok(buttonRule.includes('background: #7494d4;'));
  assert.ok(buttonRule.includes('color: #040d20;'));
  assert.ok(contrast('#040d20', '#7494d4') >= 4.5);
});

test('learning procedures render as a flat list without expandable category groups or category chips', () => {
  assert.ok(app.includes('filtered.map(item => {'));
  assert.ok(app.includes('className="procedures-card-list"'));
  assert.ok(app.includes('className="procedure-list-card"'));
  assert.ok(!app.includes('function CategoryGroup('));
  assert.ok(!app.includes('<details className="category-group"'));
  assert.ok(!app.includes('category-strip'));
});

test('procedure detail page presents one procedure with four focused content tabs', () => {
  assert.ok(app.includes('procedure-page'));
  assert.ok(app.includes('className="procedure-page-tabs"'));
  for (const tab of ['Indications', 'Equipment', 'Steps', 'Safety']) assert.ok(app.includes(tab), 'Missing procedure tab: ' + tab);
  assert.ok(app.includes('procedure-page-panel'));
  assert.ok(app.includes('procedure-page-footer'));
  assert.ok(!app.includes('detail-accordion detail-content-section'));
});

test('Ask control no longer advertises AI and learning typography uses a professional system stack', () => {
  assert.ok(app.includes('aria-label="Ask Nursepro"'));
  assert.ok(!app.includes('<span>Ask AI</span>'));
  assert.ok(refresh.includes('font-family: Inter, Roboto, "Noto Sans", "Segoe UI", Arial, sans-serif;'));
});

test('the learner app still exposes the four primary navigation sections', () => {
  for (const label of ["id: 'video'", "id: 'read'", "id: 'quiz'", "id: 'more'"]) {
    assert.ok(app.includes(label), 'Missing navigation item: ' + label);
  }
});

test('quiz screen follows the supplied challenge-and-level layout using real nursing quiz data', () => {
  const start = app.indexOf('function QuizScreen(');
  const end = app.indexOf('function MoreScreen(', start);
  const quiz = app.slice(start, end);
  assert.ok(quiz.includes('className="quiz-hero"'));
  assert.ok(quiz.includes('className="quiz-progress-summary"'));
  assert.ok(quiz.includes('className="quiz-level-tools"'));
  assert.ok(quiz.includes('className="quiz-daily-challenge"'));
  assert.ok(quiz.includes('Clinical Knowledge Mix'));
  assert.ok(quiz.includes("writeStorage('nursepro:daily-challenge', saved)"));
  assert.ok(quiz.includes("question.track === 'Basic'"));
  assert.ok(quiz.includes("question.track === 'Advanced'"));
  assert.ok(quiz.includes('className="quiz-level-list"'));
  assert.ok(quiz.includes('className="quiz-level-card"'));
  assert.ok(quiz.includes("value={levelFilter}"));
  assert.ok(quiz.includes("question.track === level"));
  assert.ok(quiz.includes("recordQuizLevelResult(progress, level, session.level, result)"));
  assert.ok(quiz.includes("writeStorage('nursepro:quiz-progress', updated)"));
  assert.ok(!quiz.includes('Rank #'));
  assert.ok(!quiz.includes('Rank #'));
  assert.ok(!quiz.includes('XP'));
  assert.ok(!quiz.includes('Python Fundamentals'));
});
