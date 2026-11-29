import { getBookPrice } from '../logic/price'
import type { Book, Category } from '../types'

export interface OpenLibraryDoc {
  key: string
  title?: string
  author_name?: string[]
  cover_i?: number
  first_publish_year?: number
  number_of_pages_median?: number
}

const UNKNOWN_AUTHOR = 'Неизвестный автор'
const UNTITLED = 'Без названия'
const COVERS_URL = 'https://covers.openlibrary.org/b/id'

function getCoverUrl(coverId?: number): string | undefined {
  if (coverId === undefined || !Number.isInteger(coverId) || coverId <= 0) {
    return undefined
  }
  return `${COVERS_URL}/${coverId}-M.jpg`
}

export function mapDocToBook(doc: OpenLibraryDoc, category: Category): Book {
  return {
    id: doc.key.replace(/^\/works\//, ''),
    title: doc.title?.trim() || UNTITLED,
    author: doc.author_name?.[0]?.trim() || UNKNOWN_AUTHOR,
    category,
    price: getBookPrice(doc.number_of_pages_median),
    cover: getCoverUrl(doc.cover_i),
    year: doc.first_publish_year,
    pages: doc.number_of_pages_median,
  }
}
