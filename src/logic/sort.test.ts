import { describe, expect, it } from 'vitest'
import type { Book } from '../types'
import { sortBooks } from './sort'

const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'Книга A',
    author: 'Автор 1',
    category: 'fantasy',
    price: 25,
  },
  {
    id: '2',
    title: 'Книга B',
    author: 'Автор 2',
    category: 'science_fiction',
    price: 40,
  },
  {
    id: '3',
    title: 'Книга C',
    author: 'Автор 3',
    category: 'history',
    price: 15,
  },
]

describe('sortBooks', () => {
  it('returns a copy in original order when order is "default"', () => {
    const result = sortBooks(MOCK_BOOKS, 'default')

    expect(result.map((book) => book.id)).toEqual(['1', '2', '3'])
    expect(result).not.toBe(MOCK_BOOKS)
  })

  it('sorts books by price ascending', () => {
    const result = sortBooks(MOCK_BOOKS, 'price-asc')
    const prices = result.map((book) => book.price)

    expect(prices).toEqual([15, 25, 40])
  })

  it('sorts books by price descending', () => {
    const result = sortBooks(MOCK_BOOKS, 'price-desc')
    const prices = result.map((book) => book.price)

    expect(prices).toEqual([40, 25, 15])
  })

  it('does not mutate the original array', () => {
    const snapshot = MOCK_BOOKS.map((book) => ({ ...book }))

    sortBooks(MOCK_BOOKS, 'price-asc')
    sortBooks(MOCK_BOOKS, 'price-desc')

    expect(MOCK_BOOKS).toEqual(snapshot)
  })
})
