import { test } from 'node:test';
import assert from 'node:assert/strict';
import { api } from '../src/api.js';

function mockFetch(t, status, payload) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (...args) => {
    calls.push(args);
    return new Response(JSON.stringify(payload), { status, headers: {'Content-Type':'application/json'} });
  });
  return calls;
}
test('GET returns parsed project records', async t => {
  const rows = [{_id:'1', title:'Aeruvo'}];
  const calls = mockFetch(t, 200, rows);
  assert.deepEqual(await api('/api/projects'), rows);
  assert.equal(calls[0][0], '/api/projects');
  assert.equal(calls[0][1].method, 'GET');
});
test('POST serializes form data and sets JSON content type', async t => {
  const body = {email:'test@example.test',password:'dummy-password'};
  const calls = mockFetch(t, 200, {ok:true});
  await api('/auth/signin',{method:'POST',body});
  assert.equal(calls[0][1].headers['Content-Type'],'application/json');
  assert.equal(calls[0][1].body,JSON.stringify(body));
  assert.equal(calls[0][1].method,'POST');
});
test('authenticated requests include bearer token and abort signal', async t => {
  const calls = mockFetch(t, 200, []);
  const signal = new AbortController().signal;
  await api('/api/contacts',{token:'dummy-token',signal});
  assert.equal(calls[0][1].headers.Authorization,'Bearer dummy-token');
  assert.equal(calls[0][1].signal,signal);
});
test('401 propagates API error and HTTP status', async t => {
  mockFetch(t, 401, {error:'Invalid credentials'});
  await assert.rejects(api('/auth/signin'), {message:'Invalid credentials',status:401});
});
test('server errors without error text use status fallback', async t => {
  mockFetch(t, 500, {});
  await assert.rejects(api('/api/projects'), {message:'Request failed (500)',status:500});
});
