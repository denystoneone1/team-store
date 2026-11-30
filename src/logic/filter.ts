import type { Book, BookFilters } from '../types'

export function filterBooks(books: Book[], filters: BookFilters): Book[] {
  const normalizedSearch = filters.search?.trim().toLowerCase() ?? ''
  const category = filters.category ?? 'all'
  const minPrice = filters.minPrice
  const maxPrice = filters.maxPrice

  return books.filter((book) => {
    if (
      normalizedSearch !== '' &&
      !book.title.toLowerCase().includes(normalizedSearch)
    ) {
      return false
    }

    if (category !== '' && category !== 'all' && book.category !== category) {
      return false
    }

    if (minPrice !== undefined && minPrice !== null && book.price < minPrice) {
      return false
    }

    if (maxPrice !== undefined && maxPrice !== null && book.price > maxPrice) {
      return false
    }

    return true
  })
}
