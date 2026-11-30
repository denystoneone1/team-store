import { describe, expect, it } from 'vitest'
import type { Book } from '../types'
import booksData from '../data/books.json'
import { sortBooks } from './sort'

const BOOKS: Book[] = booksData as Book[]

describe('sortBooks', () => {
  it('returns a copy in original order when order is "default"', () => {
    const result = sortBooks(BOOKS, 'default')

    expect(result.map((book) => book.id)).toEqual(BOOKS.map((book) => book.id))
    expect(result).not.toBe(BOOKS)
  })

  it('sorts books by price ascending', () => {
    const result = sortBooks(BOOKS, 'price-asc')
    const prices = result.map((book) => book.price)

    expect(prices).toEqual([10, 13, 16, 18, 19, 20, 21, 31, 31, 32, 37, 64])
  })

  it('sorts books by price descending', () => {
    const result = sortBooks(BOOKS, 'price-desc')
    const prices = result.map((book) => book.price)

    expect(prices).toEqual([64, 37, 32, 31, 31, 21, 20, 19, 18, 16, 13, 10])
  })

  it('does not mutate the original array', () => {
    const snapshot = BOOKS.map((book) => ({ ...book }))

    sortBooks(BOOKS, 'price-asc')
    sortBooks(BOOKS, 'price-desc')

    expect(BOOKS).toEqual(snapshot)
  })
})
