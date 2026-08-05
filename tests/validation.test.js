import assert from 'node:assert/strict'
import test from 'node:test'
import handler, {
  normalizeAiResult,
  validateRequestBody,
} from '../api/analyze.js'
import { parseAiResponse } from '../src/utils/parseAiResponse.js'

const validResult = {
  summary: 'Ringkas',
  cause: 'Penyebab',
  fixes: ['Perbaiki ini'],
  reaction: 'Kode sedang drama.',
  category: 'undefined',
}

function createResponse() {
  return {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value
    },
    end(body) {
      this.body = JSON.parse(body)
    },
  }
}

test('server request validation rejects invalid input and normalizes mode', () => {
  assert.equal(
    validateRequestBody({ errorMessage: 'TypeError', mode: 'invalid' }).mode,
    'santai',
  )
  assert.throws(() => validateRequestBody({ errorMessage: '  ' }))
  assert.throws(() =>
    validateRequestBody({ errorMessage: 'x'.repeat(12_001) }),
  )
})

test('server result validation normalizes category and rejects malformed output', () => {
  assert.equal(
    normalizeAiResult({ ...validResult, category: 'mystery' }).category,
    'default',
  )
  assert.throws(() => normalizeAiResult({ ...validResult, fixes: [] }))
  assert.throws(() => normalizeAiResult({ ...validResult, summary: '' }))
})

test('frontend parser validates, truncates, and normalizes results', () => {
  assert.equal(
    parseAiResponse({ ...validResult, summary: 'x'.repeat(400) }).summary.length,
    350,
  )
  assert.equal(
    parseAiResponse({ ...validResult, category: 'mystery' }).category,
    'default',
  )
  assert.throws(() => parseAiResponse({ ...validResult, fixes: [] }))
  assert.throws(() => parseAiResponse({ ...validResult, summary: '' }))
})

test('endpoint rejects unsupported methods and invalid bodies', async () => {
  const methodResponse = createResponse()
  await handler({ method: 'GET', headers: {} }, methodResponse)
  assert.equal(methodResponse.statusCode, 405)
  assert.equal(methodResponse.body.error.code, 'METHOD_NOT_ALLOWED')

  const invalidResponse = createResponse()
  await handler({ method: 'POST', headers: {}, body: {} }, invalidResponse)
  assert.equal(invalidResponse.statusCode, 400)
  assert.equal(invalidResponse.body.error.code, 'INVALID_INPUT')
})

test('endpoint returns a safe error when the API key is missing', async () => {
  const originalApiKey = process.env.GEMINI_API_KEY
  delete process.env.GEMINI_API_KEY

  try {
    const response = createResponse()
    await handler(
      {
        method: 'POST',
        headers: {},
        body: { errorMessage: 'TypeError: boom' },
      },
      response,
    )

    assert.equal(response.statusCode, 500)
    assert.equal(response.body.error.code, 'SERVER_CONFIG_ERROR')
  } finally {
    if (originalApiKey !== undefined) {
      process.env.GEMINI_API_KEY = originalApiKey
    }
  }
})
