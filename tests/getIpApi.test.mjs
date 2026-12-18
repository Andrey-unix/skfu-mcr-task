import test from 'node:test';
import assert from 'node:assert/strict';
import { getIpApi } from '../dist/entities/ip/api/getIpApi.js';

const makeResponse = (body, options = {}) => ({
  ok: options.ok ?? true,
  status: options.status ?? 200,
  json: async () => body
});

test('получает и возвращает IP-адрес из JSON', async () => {
  let requestedUrl = '';
  const fetchMock = async (url) => {
    requestedUrl = url;
    return makeResponse({ ip: '203.0.113.42' });
  };

  assert.equal(await getIpApi(fetchMock), '203.0.113.42');
  assert.equal(requestedUrl, 'https://api.ipify.org?format=json');
});

test('удаляет лишние пробелы вокруг IP-адреса', async () => {
  const fetchMock = async () => makeResponse({ ip: '  198.51.100.10  ' });
  assert.equal(await getIpApi(fetchMock), '198.51.100.10');
});

test('выбрасывает понятную ошибку при HTTP-ошибке', async () => {
  const fetchMock = async () => makeResponse({}, { ok: false, status: 503 });
  await assert.rejects(() => getIpApi(fetchMock), /HTTP 503/);
});

test('отклоняет ответ без поля ip', async () => {
  const fetchMock = async () => makeResponse({ address: '203.0.113.42' });
  await assert.rejects(() => getIpApi(fetchMock), /некорректные данные/);
});

test('отклоняет пустой IP-адрес', async () => {
  const fetchMock = async () => makeResponse({ ip: '   ' });
  await assert.rejects(() => getIpApi(fetchMock), /некорректные данные/);
});

test('пробрасывает сетевую ошибку fetch', async () => {
  const fetchMock = async () => {
    throw new TypeError('Failed to fetch');
  };
  await assert.rejects(() => getIpApi(fetchMock), /Failed to fetch/);
});
