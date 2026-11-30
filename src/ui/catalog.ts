import './catalog.css'
import type { Book } from '../types'
import { filterBooks } from '../logic/filter'
import { sortBooks } from '../logic/sort'
import { createBookCard } from './card'
import { type CatalogControlsState, createFiltersPanel } from './filters'

function createCatalogSection(): HTMLElement {
  const section = document.createElement('section')
  section.className = 'catalog'

  const title = document.createElement('h1')
  title.className = 'catalog__title'
  title.textContent = 'Каталог'

  section.append(title)

  return section
}

function createStatusMessage(text: string, className: string): HTMLElement {
  const message = document.createElement('p')
  message.className = className
  message.setAttribute('role', 'status')
  message.textContent = text

  return message
}

export function createCatalogLoading(): HTMLElement {
  const section = createCatalogSection()
  section.append(createStatusMessage('Загрузка книг...', 'catalog__loading'))

  return section
}

export function createCatalogPage(
  books: Book[],
  onAddToCart: (book: Book) => void,
  notice?: string,
): HTMLElement {
  const section = createCatalogSection()

  if (notice) {
    section.append(createStatusMessage(notice, 'catalog__notice'))
  }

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

  section.append(filtersPanel, grid, emptyMessage)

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
