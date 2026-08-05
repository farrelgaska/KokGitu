import assert from 'node:assert/strict'
import test from 'node:test'
import {
  HISTORY_LIMIT,
  HISTORY_STORAGE_KEY,
  clearHistory,
  deleteHistoryEntry,
  readHistory,
  saveHistoryEntry,
} from '../src/utils/historyStorage.js'

function createLocalStorage() {
  const values = new Map()

  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null
    },
    removeItem(key) {
      values.delete(key)
    },
    setItem(key, value) {
      values.set(key, String(value))
    },
  }
}

function createAnalysis(index) {
  return {
    errorMessage: `Error ${index}`,
    context: `Context ${index}`,
    responseMode: 'Roast',
    result: {
      summary: `Summary ${index}`,
      cause: `Cause ${index}`,
      fixes: [`Fix ${index}`],
      reaction: `Reaction ${index}`,
      category: 'runtime',
    },
    videoSrc: `/videos/${index}.mp4`,
  }
}

test.beforeEach(() => {
  global.window = { localStorage: createLocalStorage() }
})

test.after(() => {
  delete global.window
})

test('history keeps the newest 20 successful analyses', () => {
  for (let index = 0; index < HISTORY_LIMIT + 2; index += 1) {
    assert.ok(saveHistoryEntry(createAnalysis(index)))
  }

  const history = readHistory()
  assert.equal(history.length, HISTORY_LIMIT)
  assert.equal(history[0].errorMessage, `Error ${HISTORY_LIMIT + 1}`)
  assert.equal(history.at(-1).errorMessage, 'Error 2')
})

test('history entries can be deleted individually or cleared together', () => {
  const firstEntry = saveHistoryEntry(createAnalysis(1))
  saveHistoryEntry(createAnalysis(2))

  assert.equal(deleteHistoryEntry(firstEntry.id), true)
  assert.deepEqual(readHistory().map((entry) => entry.errorMessage), ['Error 2'])

  assert.equal(clearHistory(), true)
  assert.deepEqual(readHistory(), [])
})

test('history ignores malformed localStorage data', () => {
  window.localStorage.setItem(HISTORY_STORAGE_KEY, '{not-json')
  assert.deepEqual(readHistory(), [])

  window.localStorage.setItem(
    HISTORY_STORAGE_KEY,
    JSON.stringify([{ ...createAnalysis(1), id: 'bad', createdAt: 'not-a-date' }]),
  )
  assert.deepEqual(readHistory(), [])
})
