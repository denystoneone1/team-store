import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Book } from '../types'
import { LOAD_TIMEOUT_MS, loadBooks } from './load-books'

function book(id: string): Book {
  return {
    id,
    title: `Book ${id}`,
    author: 'Author',
    category: 'fantasy',
    price: 20,
  }
}

const apiBooks = [book('api-1'), book('api-2')]
const fallbackBooks = [book('local-1')]

afterEach(() => {
  vi.useRealTimers()
})

describe('loadBooks', () => {
  it('returns books from the API when the request succeeds', async () => {
    const result = await loadBooks(
      () => Promise.resolve(apiBooks),
      fallbackBooks,
    )

    expect(result).toEqual({ books: apiBooks, isFallback: false })
  })

  it('returns fallback books when the request fails', async () => {
    const result = await loadBooks(
      () => Promise.reject(new Error('Network error')),
      fallbackBooks,
    )

    expect(result).toEqual({ books: fallbackBooks, isFallback: true })
  })

  it('returns fallback books when the API returns an empty list', async () => {
    const result = await loadBooks(() => Promise.resolve([]), fallbackBooks)

    expect(result).toEqual({ books: fallbackBooks, isFallback: true })
  })

  it('returns fallback books when the request takes too long', async () => {
    vi.useFakeTimers()

    const promise = loadBooks(() => new Promise(() => {}), fallbackBooks)
    await vi.advanceTimersByTimeAsync(LOAD_TIMEOUT_MS)

    expect(await promise).toEqual({ books: fallbackBooks, isFallback: true })
  })
})
