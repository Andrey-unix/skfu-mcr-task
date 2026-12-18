import test from 'node:test';
import assert from 'node:assert/strict';

class FakeElement {
  constructor(text = '') {
    this._textContent = text;
    this._innerHTML = '';
    this.disabled = false;
    this.attributes = new Set();
    this.listeners = new Map();
    const classes = new Set();
    this.classList = {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name)
    };
  }

  get textContent() { return this._textContent; }
  set textContent(value) {
    this._textContent = String(value ?? '');
    this._innerHTML = '';
  }
  get innerHTML() { return this._innerHTML; }
  set innerHTML(value) {
    this._innerHTML = String(value ?? '');
    this._textContent = '';
  }
  addEventListener(name, callback) { this.listeners.set(name, callback); }
  setAttribute(name) { this.attributes.add(name); }
  removeAttribute(name) { this.attributes.delete(name); }
}

test('обработчик кнопки показывает loading, success и error', async () => {
  const button = new FakeElement();
  const buttonLabel = new FakeElement('Показать мой IP');
  const result = new FakeElement('Нажмите кнопку ниже');
  const root = new FakeElement();

  root.querySelector = (selector) => ({
    '[data-ip-show]': button,
    '[data-button-label]': buttonLabel,
    '[data-ip-result]': result
  })[selector] ?? null;

  globalThis.document = {
    readyState: 'complete',
    querySelector: (selector) => selector === '#app' ? root : null
  };

  const originalFetch = globalThis.fetch;
  const originalConsoleError = console.error;
  console.error = () => {};

  try {
    await import('../dist/index.js');
    const click = button.listeners.get('click');
    assert.equal(typeof click, 'function');

    let resolveFetch;
    globalThis.fetch = () => new Promise((resolve) => { resolveFetch = resolve; });
    const pendingRequest = click();

    assert.equal(button.disabled, true);
    assert.equal(button.attributes.has('aria-busy'), true);
    assert.match(result.innerHTML, /role="status"/);
    assert.equal(result.classList.contains('ip-viewer__result--loading'), true);

    resolveFetch({
      ok: true,
      status: 200,
      json: async () => ({ ip: '203.0.113.70' })
    });
    await pendingRequest;

    assert.equal(result.textContent, '203.0.113.70');
    assert.equal(result.classList.contains('ip-viewer__result--success'), true);
    assert.equal(button.disabled, false);
    assert.equal(buttonLabel.textContent, 'Обновить IP');

    globalThis.fetch = async () => { throw new TypeError('Network unavailable'); };
    await click();

    assert.match(result.textContent, /Не удалось получить IP-адрес/);
    assert.equal(result.classList.contains('ip-viewer__result--error'), true);
    assert.equal(button.disabled, false);
    assert.equal(buttonLabel.textContent, 'Попробовать снова');
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
    delete globalThis.document;
  }
});
