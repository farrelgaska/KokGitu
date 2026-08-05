import { parseAiResponse } from '../utils/parseAiResponse.js'

function createServiceError(code, status) {
  const error = new Error('Analysis request failed')
  error.code = code
  error.status = status
  return error
}

async function readJson(response) {
  let responseText

  try {
    responseText = await response.text()
  } catch {
    throw createServiceError('NETWORK_ERROR', response.status)
  }

  if (!responseText) return null

  try {
    return JSON.parse(responseText)
  } catch {
    throw createServiceError('INVALID_AI_RESPONSE', response.status)
  }
}

async function analyzeError({ errorMessage, context, mode, signal }) {
  let response

  try {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ errorMessage, context, mode }),
      signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') throw error
    throw createServiceError('NETWORK_ERROR')
  }

  const payload = await readJson(response)

  if (!response.ok) {
    const responseCode = payload?.error?.code
    const code =
      typeof responseCode === 'string'
        ? responseCode
        : response.status === 429
          ? 'AI_RATE_LIMITED'
          : 'AI_REQUEST_FAILED'

    throw createServiceError(code, response.status)
  }

  return parseAiResponse(payload?.data)
}

export { analyzeError }
