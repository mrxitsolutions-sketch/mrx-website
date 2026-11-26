const workspaceTabs = document.querySelectorAll('[role="tab"]');

function openWorkspaceTab(current) {
  for (const tab of workspaceTabs) {
    const isActive = tab === current;
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !isActive;
  }
}

for (const [position, tab] of [...workspaceTabs].entries()) {
  tab.addEventListener('click', () => openWorkspaceTab(tab));
  tab.addEventListener('keydown', (event) => {
    const last = workspaceTabs.length - 1;
    const next = {
      ArrowLeft: (position + last) % workspaceTabs.length,
      ArrowRight: (position + 1) % workspaceTabs.length,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    openWorkspaceTab(workspaceTabs[next]);
    workspaceTabs[next].focus();
  });
}

const range = document.querySelector('#compare-range');
if (range) {
  const photo = document.querySelector('[data-compare]');
  range.addEventListener('input', () => photo.style.setProperty('--split', `${range.value}%`));
}

const examples = {
  time: 'Example reply: It is 10:30. You can tap Stop to interrupt playback.',
  note: 'Example reply: Draft saved for review: Bring the sketch and checklist to the studio.',
  cancel: 'Example status: Request cancelled. The interface is ready for another prompt.',
};
for (const button of document.querySelectorAll('[data-voice]')) {
  button.addEventListener('click', () => {
    document.querySelector('#voice-output').textContent = examples[button.dataset.voice];
  });
}

const lookup = document.querySelector('#lookup-form');
if (lookup) {
  const results = new Map([
    ['DEMO-01', 'Sample Algebra · 72 points'],
    ['DEMO-02', 'Sample Writing · 84 points'],
    ['DEMO-03', 'Sample Computing · 91 points'],
  ]);
  lookup.addEventListener('submit', (event) => {
    event.preventDefault();
    const reference = document.querySelector('#reference').value.trim().toUpperCase();
    document.querySelector('#lookup-output').textContent =
      results.get(reference) ?? 'No matching sample. Try DEMO-01, DEMO-02, or DEMO-03.';
  });
}

const calculator = document.querySelector('#calc-form');
if (calculator) {
  const operations = {
    '+': (left, right) => left + right,
    '-': (left, right) => left - right,
    '*': (left, right) => left * right,
    '/': (left, right) => left / right,
  };
  calculator.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(calculator);
    const operator = data.get('operator');
    const right = Number(data.get('right'));
    const number = operations[operator](Number(data.get('left')), right);
    const result = operator === '/' && right === 0
      ? 'Choose a nonzero divisor.'
      : Number.isFinite(number)
        ? new Intl.NumberFormat('en', { maximumSignificantDigits: 12 }).format(number)
        : 'That result is outside the supported number range.';
    document.querySelector('#calc-output').textContent = result;
  });
}
