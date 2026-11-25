import { test } from 'node:test'
import assert from 'node:assert/strict'
import { automaticLoginUrl } from '../lib/automatic-login.mjs'
test('only enabled normal visits start a silent SSO check', () => {
  assert.equal(automaticLoginUrl(false, ''), null)
  for (const search of ['?auto=0', '?local=1', '?msg=denied']) assert.equal(automaticLoginUrl(true, search), null)
  const url = new URL(automaticLoginUrl(true, '?next=%2Fp%2Fdesign-docs%3Fx%3D1'), 'https://moa.example.test')
  assert.equal(url.pathname, '/api/oidc/login')
  assert.equal(url.searchParams.get('automatic'), '1')
  assert.equal(url.searchParams.get('next'), '/p/design-docs?x=1')
})
