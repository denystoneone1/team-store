import './catalog.css'
import type { Book } from '../types'
import { filterBooks } from '../logic/filter'
import { sortBooks } from '../logic/sort'
import { createBookCard } from './card'
import { type CatalogControlsState, createFiltersPanel } from './filters'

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

  const emptyMessage = document.createElement('p')
  emptyMessage.className = 'catalog__empty'
  emptyMessage.textContent = 'Ничего не найдено'
  emptyMessage.hidden = true

  function renderBooks(list: Book[]): void {
    if (list.length === 0) {
      grid.replaceChildren()
      grid.hidden = true
      emptyMessage.hidden = false
      return
    }

    emptyMessage.hidden = true
    grid.hidden = false
    const cards = list.map((book) => createBookCard(book, onAddToCart))
    grid.replaceChildren(...cards)
  }

  function handleControlsChange(state: CatalogControlsState): void {
    const filtered = filterBooks(books, state.filters)
    const sorted = sortBooks(filtered, state.sort)
    renderBooks(sorted)
  }

  const filtersPanel = createFiltersPanel(handleControlsChange)

  renderBooks(books)

  section.append(title, filtersPanel, grid, emptyMessage)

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
