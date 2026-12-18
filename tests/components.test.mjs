import test from 'node:test';
import assert from 'node:assert/strict';
import App from '../dist/App.js';
import IpViewer from '../dist/widgets/IpViewer/IpViewer.js';
import Spinner from '../dist/shared/ui/Spinner/Spinner.js';

test('App собирает основную страницу приложения', () => {
  const html = App();
  assert.match(html, /class="app-shell"/);
  assert.match(html, /мой<span>IP<\/span>/);
  assert.match(html, /Узнайте свой IP/);
});

test('IpViewer содержит область результата и кнопку запроса', () => {
  const html = IpViewer();
  assert.match(html, /data-ip-result/);
  assert.match(html, /data-ip-show/);
  assert.match(html, /aria-live="polite"/);
});

test('Spinner возвращает доступную разметку индикатора загрузки', () => {
  const html = Spinner({ label: 'Загрузка теста' });
  assert.match(html, /role="status"/);
  assert.match(html, /aria-label="Загрузка теста"/);
  assert.match(html, /spinner__circle/);
});
