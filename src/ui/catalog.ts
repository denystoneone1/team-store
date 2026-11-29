import './catalog.css'
import type { Book } from '../types'
import { createBookCard } from './card'

export function createCatalogPage(
  books: Book[],
  onAddToCart: (book: Book) => void,
): HTMLElement {
  const section = document.createElement('section')
  section.className = 'catalog'

  const title = document.createElement('h1')
  title.className = 'catalog__title'
  title.textContent = 'Каталог'

  const grid = document.createElement('div')
  grid.className = 'catalog__grid'

  const cards = books.map((book) => createBookCard(book, onAddToCart))
  grid.append(...cards)

  section.append(title, grid)

  return section
}

export function showAddedToCartToast(bookTitle: string): void {
  const existingToast = document.querySelector('.catalog__toast')
  existingToast?.remove()

  const toast = document.createElement('div')
  toast.className = 'catalog__toast'
  toast.textContent = `Книга «${bookTitle}» добавлена в корзину`

  document.body.append(toast)

  window.setTimeout(() => {
    toast.remove()
  }, 2500)
}
