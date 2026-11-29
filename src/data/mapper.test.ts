import { describe, expect, it } from 'vitest'
import { getBookPrice } from '../logic/price'
import { mapDocToBook, type OpenLibraryDoc } from './mapper'

const fullDoc: OpenLibraryDoc = {
  key: '/works/OL123W',
  title: 'Dune',
  author_name: ['Frank Herbert'],
  cover_i: 12345,
  first_publish_year: 1965,
  number_of_pages_median: 600,
}

describe('mapDocToBook', () => {
  it('maps a doc with all fields to a book', () => {
    expect(mapDocToBook(fullDoc, 'science_fiction')).toEqual({
      id: 'OL123W',
      title: 'Dune',
      author: 'Frank Herbert',
      category: 'science_fiction',
      price: 35,
      cover: 'https://covers.openlibrary.org/b/id/12345-M.jpg',
      year: 1965,
      pages: 600,
    })
  })

  it('removes the /works/ prefix from the key', () => {
    expect(mapDocToBook(fullDoc, 'fantasy').id).toBe('OL123W')
  })

  it('keeps the category from the request', () => {
    expect(mapDocToBook(fullDoc, 'history').category).toBe('history')
  })

  it('takes the first author when there are several', () => {
    const doc = { ...fullDoc, author_name: ['Neil Gaiman', 'Terry Pratchett'] }
    expect(mapDocToBook(doc, 'fantasy').author).toBe('Neil Gaiman')
  })

  it('uses a placeholder author when the author is missing', () => {
    const noAuthors = [undefined, [], [''], ['   ']]
    for (const author_name of noAuthors) {
      const doc = { ...fullDoc, author_name }
      expect(mapDocToBook(doc, 'fantasy').author).toBe('Неизвестный автор')
    }
  })

  it('uses a placeholder title when the title is missing', () => {
    expect(
      mapDocToBook({ ...fullDoc, title: undefined }, 'fantasy').title,
    ).toBe('Без названия')
    expect(mapDocToBook({ ...fullDoc, title: '  ' }, 'fantasy').title).toBe(
      'Без названия',
    )
  })

  it('trims spaces in the title and author', () => {
    const doc = {
      ...fullDoc,
      title: '  Dune ',
      author_name: [' Frank Herbert  '],
    }
    const book = mapDocToBook(doc, 'science_fiction')
    expect(book.title).toBe('Dune')
    expect(book.author).toBe('Frank Herbert')
  })

  it('leaves the cover empty when there is no valid cover id', () => {
    const noCovers = [undefined, 0, -1, 1.5]
    for (const cover_i of noCovers) {
      const doc = { ...fullDoc, cover_i }
      expect(mapDocToBook(doc, 'fantasy').cover).toBeUndefined()
    }
  })

  it('calculates the price from the page count', () => {
    expect(mapDocToBook(fullDoc, 'fantasy').price).toBe(getBookPrice(600))
  })

  it('uses the default price and no year or pages for a doc with only a key', () => {
    const book = mapDocToBook({ key: '/works/OL1W' }, 'children')
    expect(book).toEqual({
      id: 'OL1W',
      title: 'Без названия',
      author: 'Неизвестный автор',
      category: 'children',
      price: getBookPrice(),
      cover: undefined,
      year: undefined,
      pages: undefined,
    })
  })
})
