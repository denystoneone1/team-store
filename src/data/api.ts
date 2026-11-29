import { CATEGORIES, type Book, type Category } from '../types'
import { mapDocToBook, type OpenLibraryDoc } from './mapper'

const SEARCH_URL = 'https://openlibrary.org/search.json'
const BOOKS_PER_CATEGORY = 12
const ATTEMPTS_PER_CATEGORY = 2
const FIELDS = [
  'key',
  'title',
  'author_name',
  'cover_i',
  'first_publish_year',
  'number_of_pages_median',
].join(',')

interface SearchResponse {
  docs?: OpenLibraryDoc[]
}

export async function fetchBooks(subject: Category): Promise<Book[]> {
  const params = new URLSearchParams({
    subject,
    limit: String(BOOKS_PER_CATEGORY),
    fields: FIELDS,
  })

  const response = await fetch(`${SEARCH_URL}?${params}`)

  if (!response.ok) {
    throw new Error(`Open Library request failed: ${response.status}`)
  }

  const data: SearchResponse = await response.json()
  return (data.docs ?? []).map((doc) => mapDocToBook(doc, subject))
}

async function fetchBooksWithRetry(subject: Category): Promise<Book[]> {
  let lastError: unknown

  for (let attempt = 1; attempt <= ATTEMPTS_PER_CATEGORY; attempt += 1) {
    try {
      return await fetchBooks(subject)
    } catch (error) {
      lastError = error
    }
  }

  throw lastError
}

export async function fetchAllBooks(): Promise<Book[]> {
  const results = await Promise.allSettled(
    CATEGORIES.map((category) => fetchBooksWithRetry(category)),
  )

  const loaded = results.filter((result) => result.status === 'fulfilled')

  if (loaded.length === 0) {
    throw new Error('Open Library is unavailable')
  }

  const seenIds = new Set<string>()

  return loaded
    .flatMap((result) => result.value)
    .filter((book) => {
      if (seenIds.has(book.id)) {
        return false
      }
      seenIds.add(book.id)
      return true
    })
}
