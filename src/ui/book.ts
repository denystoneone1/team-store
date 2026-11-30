import './book.css'
import { type Book, CATEGORY_LABELS } from '../types'
import { FALLBACK_COVER } from './card'

export function createBookLoading(): HTMLElement {
  const section = document.createElement('section')
  section.className = 'book-page'

  const message = document.createElement('p')
  message.className = 'book-page__loading'
  message.setAttribute('role', 'status')
  message.textContent = 'Загрузка книги...'

  section.append(message)

  return section
}

export function createBookPage(
  book: Book | undefined,
  onAddToCart: (book: Book) => void,
): HTMLElement {
  const section = document.createElement('section')
  section.className = 'book-page'

  if (!book) {
    const notFound = document.createElement('div')
    notFound.className = 'book-page__not-found'

    const message = document.createElement('h1')
    message.className = 'book-page__not-found-title'
    message.textContent = 'Книга не найдена'

    const catalogLink = document.createElement('a')
    catalogLink.href = '#/catalog'
    catalogLink.className = 'book-page__back'
    catalogLink.textContent = 'Назад в каталог'

    notFound.append(message, catalogLink)
    section.append(notFound)

    return section
  }

  const backButton = document.createElement('a')
  backButton.href = '#/catalog'
  backButton.className = 'book-page__back'
  backButton.textContent = '← Назад в каталог'

  const content = document.createElement('div')
  content.className = 'book-page__content'

  const coverWrapper = document.createElement('div')
  coverWrapper.className = 'book-page__cover-wrapper'

  const cover = document.createElement('img')
  cover.className = 'book-page__cover'
  cover.src = book.cover || FALLBACK_COVER
  cover.alt = book.title
  cover.onerror = () => {
    cover.onerror = null
    cover.src = FALLBACK_COVER
  }

  coverWrapper.append(cover)

  const info = document.createElement('div')
  info.className = 'book-page__info'

  const category = document.createElement('span')
  category.className = 'book-page__category'
  category.textContent = CATEGORY_LABELS[book.category]

  const title = document.createElement('h1')
  title.className = 'book-page__title'
  title.textContent = book.title

  const author = document.createElement('p')
  author.className = 'book-page__author'
  author.textContent = book.author

  const meta = document.createElement('div')
  meta.className = 'book-page__meta'

  const year = document.createElement('p')
  year.textContent = `Год издания: ${book.year ?? 'не указан'}`

  const pages = document.createElement('p')
  pages.textContent = `Страниц: ${book.pages ?? 'не указано'}`

  meta.append(year, pages)

  const actions = document.createElement('div')
  actions.className = 'book-page__actions'

  const price = document.createElement('span')
  price.className = 'book-page__price'
  price.textContent = `$${book.price}`

  const addButton = document.createElement('button')
  addButton.type = 'button'
  addButton.className = 'book-page__add-btn'
  addButton.textContent = 'В корзину'
  addButton.addEventListener('click', () => {
    onAddToCart(book)
  })

  actions.append(price, addButton)
  info.append(category, title, author, meta, actions)
  content.append(coverWrapper, info)
  section.append(backButton, content)

  return section
}
