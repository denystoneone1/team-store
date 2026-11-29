import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Category } from '../types'
import { fetchAllBooks, fetchBooks } from './api'
import type { OpenLibraryDoc } from './mapper'

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status })
}

function doc(id: string, title = 'Book'): OpenLibraryDoc {
  return {
    key: `/works/${id}`,
    title,
    author_name: ['Author'],
    number_of_pages_median: 300,
  }
}

function subjectOf(url: string): Category {
  return new URL(url).searchParams.get('subject') as Category
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('fetchBooks', () => {
  it('requests books of the given subject with the needed fields', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ docs: [] }))
    vi.stubGlobal('fetch', fetchMock)

    await fetchBooks('fantasy')

    const url = new URL(fetchMock.mock.calls[0][0])
    expect(url.origin + url.pathname).toBe(
      'https://openlibrary.org/search.json',
    )
    expect(url.searchParams.get('subject')).toBe('fantasy')
    expect(url.searchParams.get('limit')).toBe('12')
    expect(url.searchParams.get('fields')).toBe(
      'key,title,author_name,cover_i,first_publish_year,number_of_pages_median',
    )
  })

  it('maps docs to books of the requested category', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ docs: [doc('OL1W', 'Dune')] })),
    )

    const books = await fetchBooks('science_fiction')

    expect(books).toHaveLength(1)
    expect(books[0]).toMatchObject({
      id: 'OL1W',
      title: 'Dune',
      category: 'science_fiction',
      price: 20,
    })
  })

  it('returns an empty list when the response has no docs', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({})))
    await expect(fetchBooks('history')).resolves.toEqual([])
  })

  it('throws when the response status is not ok', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({}, 500)))
    await expect(fetchBooks('history')).rejects.toThrow('500')
  })

  it('throws when the network fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    )
    await expect(fetchBooks('history')).rejects.toThrow('Failed to fetch')
  })
})

describe('fetchAllBooks', () => {
  it('loads all categories', async () => {
    const fetchMock = vi.fn((url: string) =>
      Promise.resolve(jsonResponse({ docs: [doc(`OL-${subjectOf(url)}`)] })),
    )
    vi.stubGlobal('fetch', fetchMock)

    const books = await fetchAllBooks()

    expect(fetchMock).toHaveBeenCalledTimes(4)
    expect(books.map((book) => book.category)).toEqual([
      'fantasy',
      'science_fiction',
      'history',
      'children',
    ])
  })

  it('keeps one copy of a book found in several categories', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(jsonResponse({ docs: [doc('OL1W')] }))),
    )

    const books = await fetchAllBooks()

    expect(books).toHaveLength(1)
    expect(books[0].category).toBe('fantasy')
  })

  it('retries a category once after a failure', async () => {
    let historyCalls = 0
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => {
        const subject = subjectOf(url)
        if (subject === 'history' && historyCalls++ === 0) {
          return Promise.reject(new TypeError('Failed to fetch'))
        }
        return Promise.resolve(jsonResponse({ docs: [doc(`OL-${subject}`)] }))
      }),
    )

    const books = await fetchAllBooks()

    expect(historyCalls).toBe(2)
    expect(books).toHaveLength(4)
  })

  it('returns the other categories when one category fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => {
        const subject = subjectOf(url)
        if (subject === 'children') {
          return Promise.resolve(jsonResponse({}, 503))
        }
        return Promise.resolve(jsonResponse({ docs: [doc(`OL-${subject}`)] }))
      }),
    )

    const books = await fetchAllBooks()

    expect(books.map((book) => book.category)).toEqual([
      'fantasy',
      'science_fiction',
      'history',
    ])
  })

  it('throws when no category could be loaded', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    )
    await expect(fetchAllBooks()).rejects.toThrow('Open Library is unavailable')
  })
})
