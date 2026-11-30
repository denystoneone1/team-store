import { describe, expect, it } from 'vitest'
import type { Book } from '../types'
import { filterBooks } from './filter'

const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'Властелин колец',
    author: 'Дж. Р. Р. Толкин',
    category: 'fantasy',
    price: 25,
  },
  {
    id: '2',
    title: 'Дюна',
    author: 'Фрэнк Герберт',
    category: 'science_fiction',
    price: 30,
  },
  {
    id: '3',
    title: 'История мира',
    author: 'Автор Историк',
    category: 'history',
    price: 15,
  },
  {
    id: '4',
    title: 'Гарри Поттер и философский камень',
    author: 'Дж. К. Роулинг',
    category: 'fantasy',
    price: 20,
  },
]

describe('filterBooks', () => {
  it('returns all books when filters are empty or default', () => {
    expect(filterBooks(MOCK_BOOKS, {})).toEqual(MOCK_BOOKS)
    expect(
      filterBooks(MOCK_BOOKS, {
        search: '   ',
        category: 'all',
        minPrice: null,
        maxPrice: null,
      }),
    ).toEqual(MOCK_BOOKS)
  })

  it('filters by title substring case-insensitively', () => {
    const result = filterBooks(MOCK_BOOKS, { search: 'КОЛЕЦ' })
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })

  it('filters by category and ignores "all"', () => {
    const fantasyBooks = filterBooks(MOCK_BOOKS, { category: 'fantasy' })
    expect(fantasyBooks.map((book) => book.id)).toEqual(['1', '4'])

    const allBooks = filterBooks(MOCK_BOOKS, { category: 'all' })
    expect(allBooks).toHaveLength(4)
  })

  it('filters by minPrice and maxPrice inclusively', () => {
    const from20 = filterBooks(MOCK_BOOKS, { minPrice: 20 })
    expect(from20.map((book) => book.id)).toEqual(['1', '2', '4'])

    const upTo25 = filterBooks(MOCK_BOOKS, { maxPrice: 25 })
    expect(upTo25.map((book) => book.id)).toEqual(['1', '3', '4'])

    const between20And25 = filterBooks(MOCK_BOOKS, {
      minPrice: 20,
      maxPrice: 25,
    })
    expect(between20And25.map((book) => book.id)).toEqual(['1', '4'])
  })

  it('applies all filter conditions simultaneously', () => {
    const result = filterBooks(MOCK_BOOKS, {
      search: 'гарри',
      category: 'fantasy',
      minPrice: 15,
      maxPrice: 20,
    })

    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('4')
  })

  it('returns an empty array when no books match', () => {
    const result = filterBooks(MOCK_BOOKS, {
      search: 'несуществующая книга',
      category: 'children',
      minPrice: 100,
    })

    expect(result).toEqual([])
  })
})
