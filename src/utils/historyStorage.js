const HISTORY_STORAGE_KEY = 'kokgitu.analysisHistory.v1'
const HISTORY_LIMIT = 20

const responseModes = new Set(['Santai', 'Roast', 'Ragebait'])

function getStorage() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidEntry(entry) {
  return Boolean(
    entry &&
      typeof entry === 'object' &&
      isNonEmptyString(entry.id) &&
      isNonEmptyString(entry.createdAt) &&
      !Number.isNaN(Date.parse(entry.createdAt)) &&
      isNonEmptyString(entry.errorMessage) &&
      typeof entry.context === 'string' &&
      responseModes.has(entry.responseMode) &&
      entry.result &&
      isNonEmptyString(entry.result.summary) &&
      isNonEmptyString(entry.result.cause) &&
      isNonEmptyString(entry.result.reaction) &&
      isNonEmptyString(entry.result.category) &&
      Array.isArray(entry.result.fixes) &&
      entry.result.fixes.length > 0 &&
      entry.result.fixes.every(isNonEmptyString),
  )
}

function createEntryId() {
  if (typeof crypto?.randomUUID === 'function') return crypto.randomUUID()

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function readHistory() {
  const storage = getStorage()
  if (!storage) return []

  try {
    const parsedHistory = JSON.parse(storage.getItem(HISTORY_STORAGE_KEY) ?? '[]')
    if (!Array.isArray(parsedHistory)) return []

    return parsedHistory.filter(isValidEntry).slice(0, HISTORY_LIMIT)
  } catch {
    return []
  }
}

function writeHistory(entries) {
  const storage = getStorage()
  if (!storage) return false

  try {
    storage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, HISTORY_LIMIT)))
    return true
  } catch {
    return false
  }
}

function saveHistoryEntry({ errorMessage, context, responseMode, result, videoSrc }) {
  const entry = {
    id: createEntryId(),
    createdAt: new Date().toISOString(),
    errorMessage: typeof errorMessage === 'string' ? errorMessage.trim() : '',
    context: typeof context === 'string' ? context.trim() : '',
    responseMode: responseModes.has(responseMode) ? responseMode : 'Santai',
    result,
    videoSrc: typeof videoSrc === 'string' ? videoSrc : null,
  }

  if (!isValidEntry(entry)) return null

  return writeHistory([entry, ...readHistory()]) ? entry : null
}

function deleteHistoryEntry(entryId) {
  return writeHistory(readHistory().filter((entry) => entry.id !== entryId))
}

function clearHistory() {
  const storage = getStorage()
  if (!storage) return false

  try {
    storage.removeItem(HISTORY_STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

export {
  HISTORY_LIMIT,
  HISTORY_STORAGE_KEY,
  clearHistory,
  deleteHistoryEntry,
  readHistory,
  saveHistoryEntry,
}
