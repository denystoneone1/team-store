import type { Book } from '../types'

export const LOAD_TIMEOUT_MS = 10000

export interface LoadBooksResult {
  books: Book[]
  isFallback: boolean
}

export async function loadBooks(
  fetchBooks: () => Promise<Book[]>,
  fallback: Book[],
  timeoutMs = LOAD_TIMEOUT_MS,
): Promise<LoadBooksResult> {
  let timerId: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timerId = setTimeout(
      () => reject(new Error('Loading timed out')),
      timeoutMs,
    )
  })

  try {
    const books = await Promise.race([fetchBooks(), timeout])

    if (books.length === 0) {
      return { books: fallback, isFallback: true }
    }

    return { books, isFallback: false }
  } catch {
    return { books: fallback, isFallback: true }
  } finally {
    clearTimeout(timerId)
  }
}
