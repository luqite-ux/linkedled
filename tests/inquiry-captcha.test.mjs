import assert from 'node:assert/strict'
import test from 'node:test'
import { issueCaptchaChallenge, verifyCaptchaSubmission } from '../lib/inquiry-captcha.ts'

function memoryStore() {
  const active = new Map()
  const key = (r) => `${r.tenantId}:${r.siteScopeHash}:${r.formScopeHash}`
  return {
    issue(rec) {
      active.set(key(rec), { challengeHash: rec.challengeHash, tokenHash: rec.tokenHash, expiresAt: rec.expiresAt, used: false })
    },
    consume(rec) {
      const k = key(rec)
      const cur = active.get(k)
      if (!cur || cur.used || cur.challengeHash !== rec.challengeHash) return false
      cur.used = true
      if (!rec.tokenHash || cur.tokenHash !== rec.tokenHash) return false
      return true
    },
  }
}

test('atomic CAPTCHA issue, invalid consume, and replay prevention', async () => {
  process.env.NODE_ENV = 'test'
  const store = memoryStore()
  const secret = '0123456789abcdef0123456789abcdef0123456789abcdef'
  const tenantId = '545bde72-029d-4d83-92b8-a62906e00d6b'
  const siteScope = 'linkedled-global'
  const scopeA = 'captcha_form_a_scope_0123456789'
  const scopeB = 'captcha_form_b_scope_0123456789'

  const chA = await issueCaptchaChallenge({ secret, tenantId, siteScope, scope: scopeA, store })
  assert.ok(chA.testAnswer && chA.testAnswer.length === 4)
  assert.ok(!chA.svg.includes(chA.testAnswer), 'SVG must never contain plaintext answer')

  // Scope mismatch fails without leaking scope B
  const chB = await issueCaptchaChallenge({ secret, tenantId, siteScope, scope: scopeB, store })
  const wrongScope = await verifyCaptchaSubmission({ secret, tenantId, siteScope, scope: scopeB, token: chA.token, answer: chA.testAnswer, store })
  assert.equal(wrongScope.ok, false)

  // Scope B still works independently after scope A failed attempt
  const validB = await verifyCaptchaSubmission({ secret, tenantId, siteScope, scope: scopeB, token: chB.token, answer: chB.testAnswer, store })
  assert.equal(validB.ok, true)

  // Wrong answer consumes challenge A so subsequent replay fails
  const chA2 = await issueCaptchaChallenge({ secret, tenantId, siteScope, scope: scopeA, store })
  const wrongAns = await verifyCaptchaSubmission({ secret, tenantId, siteScope, scope: scopeA, token: chA2.token, answer: 'ZZZZ', store })
  assert.equal(wrongAns.ok, false)

  const replayA2 = await verifyCaptchaSubmission({ secret, tenantId, siteScope, scope: scopeA, token: chA2.token, answer: chA2.testAnswer, store })
  assert.equal(replayA2.ok, false)

  // Fresh issue succeeds once then blocks replay
  const chA3 = await issueCaptchaChallenge({ secret, tenantId, siteScope, scope: scopeA, store })
  const validA3 = await verifyCaptchaSubmission({ secret, tenantId, siteScope, scope: scopeA, token: chA3.token, answer: chA3.testAnswer, store })
  assert.equal(validA3.ok, true)
  const replayA3 = await verifyCaptchaSubmission({ secret, tenantId, siteScope, scope: scopeA, token: chA3.token, answer: chA3.testAnswer, store })
  assert.equal(replayA3.ok, false)
})
