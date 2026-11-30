import type { Book } from '../types'

export type SortOrder = 'default' | 'price-asc' | 'price-desc'

export function sortBooks(books: Book[], order: SortOrder = 'default'): Book[] {
  if (order === 'price-asc') {
    return [...books].sort((a, b) => a.price - b.price)
  }

  if (order === 'price-desc') {
    return [...books].sort((a, b) => b.price - a.price)
  }

  return [...books]
}
