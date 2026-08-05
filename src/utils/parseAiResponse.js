const allowedCategories = new Set([
  'undefined',
  'syntax',
  'cors',
  'network',
  'not-found',
  'runtime',
  'type-error',
  'reference-error',
  'dependency',
  'build',
  'default',
])

function createInvalidResponseError() {
  const error = new Error('Invalid analysis response')
  error.code = 'INVALID_AI_RESPONSE'
  return error
}

function normalizeString(value, maximumLength) {
  if (typeof value !== 'string') return ''
  return value.replaceAll('\u0000', '').trim().slice(0, maximumLength)
}

function parseAiResponse(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw createInvalidResponseError()
  }

  const summary = normalizeString(value.summary, 350)
  const cause = normalizeString(value.cause, 600)
  const reaction = normalizeString(value.reaction, 220)
  const fixes = Array.isArray(value.fixes)
    ? value.fixes
        .map((fix) => normalizeString(fix, 300))
        .filter(Boolean)
        .slice(0, 5)
    : []

  if (!summary || !cause || !reaction || fixes.length === 0) {
    throw createInvalidResponseError()
  }

  return {
    summary,
    cause,
    fixes,
    reaction,
    category: allowedCategories.has(value.category) ? value.category : 'default',
  }
}

export { parseAiResponse }
