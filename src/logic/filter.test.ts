import { describe, expect, it } from 'vitest'
import type { Book } from '../types'
import booksData from '../data/books.json'
import { filterBooks } from './filter'

const BOOKS: Book[] = booksData as Book[]

describe('filterBooks', () => {
  it('returns all books when filters are empty or default', () => {
    expect(filterBooks(BOOKS, {})).toEqual(BOOKS)
    expect(
      filterBooks(BOOKS, {
        search: '   ',
        category: 'all',
        minPrice: null,
        maxPrice: null,
      }),
    ).toEqual(BOOKS)
  })

  it('filters by title substring case-insensitively', () => {
    const result = filterBooks(BOOKS, { search: 'hobbit' })
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('OL27482W')
  })

  it('filters by category and ignores "all"', () => {
    const fantasyBooks = filterBooks(BOOKS, { category: 'fantasy' })
    expect(fantasyBooks).toHaveLength(3)
    expect(fantasyBooks.every((book) => book.category === 'fantasy')).toBe(true)

    const allBooks = filterBooks(BOOKS, { category: 'all' })
    expect(allBooks).toHaveLength(12)
  })

  it('filters by minPrice and maxPrice inclusively', () => {
    const from32 = filterBooks(BOOKS, { minPrice: 32 })
    expect(from32.map((book) => book.id)).toEqual([
      'OL27448W',
      'OL1629183W',
      'OL15100470W',
    ])

    const upTo16 = filterBooks(BOOKS, { maxPrice: 16 })
    expect(upTo16.map((book) => book.id)).toEqual([
      'OL82563W',
      'OL45804W',
      'OL99499W',
    ])

    const between20And31 = filterBooks(BOOKS, {
      minPrice: 20,
      maxPrice: 31,
    })
    expect(between20And31.map((book) => book.id)).toEqual([
      'OL27482W',
      'OL893414W',
      'OL50283W',
      'OL99509W',
    ])
  })

  it('applies all filter conditions simultaneously', () => {
    const result = filterBooks(BOOKS, {
      search: 'children',
      category: 'children',
      minPrice: 10,
      maxPrice: 20,
    })

    expect(result.map((book) => book.id)).toEqual(['OL99509W', 'OL99499W'])
  })

  it('returns an empty array when no books match', () => {
    const result = filterBooks(BOOKS, {
      search: 'non-existent-book',
      category: 'history',
      minPrice: 100,
    })

    expect(result).toEqual([])
  })
})
