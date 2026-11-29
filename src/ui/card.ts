import './card.css'
import { type Book, CATEGORY_LABELS } from '../types'

const SVG_NS = 'http://www.w3.org/2000/svg'

export const FALLBACK_COVER = `data:image/svg+xml;utf8,<svg xmlns='${SVG_NS}' width='200' height='300'><rect width='100%' height='100%' fill='%23e5e7eb'/><text x='50%' y='50%' fill='%236b7280' font-family='sans-serif' font-size='14' text-anchor='middle'>Нет обложки</text></svg>`

export function createBookCard(
  book: Book,
  onAddToCart?: (book: Book) => void,
): HTMLElement {
  const card = document.createElement('article')
  card.className = 'book-card'
  card.dataset.bookId = book.id
  card.tabIndex = 0
  card.setAttribute('role', 'link')
  card.setAttribute('aria-label', `${book.title}, ${book.author}`)

  const openBookPage = (): void => {
    window.location.hash = `#/book/${encodeURIComponent(book.id)}`
  }

  card.addEventListener('click', openBookPage)
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target === card) {
      openBookPage()
    }
  })

  const imageWrapper = document.createElement('div')
  imageWrapper.className = 'book-card__cover-wrapper'

  const cover = document.createElement('img')
  cover.className = 'book-card__cover'
  cover.src = book.cover || FALLBACK_COVER
  cover.alt = book.title
  cover.loading = 'lazy'
  cover.onerror = () => {
    cover.onerror = null
    cover.src = FALLBACK_COVER
  }

  imageWrapper.append(cover)

  const cardBody = document.createElement('div')
  cardBody.className = 'book-card__body'

  const cardCategory = document.createElement('span')
  cardCategory.className = 'book-card__category'
  cardCategory.textContent = CATEGORY_LABELS[book.category]

  const cardTitle = document.createElement('h3')
  cardTitle.className = 'book-card__title'
  cardTitle.textContent = book.title
  cardTitle.title = book.title

  const cardAuthor = document.createElement('p')
  cardAuthor.className = 'book-card__author'
  cardAuthor.textContent = book.author
  cardAuthor.title = book.author

  const cardFooter = document.createElement('div')
  cardFooter.className = 'book-card__footer'

  const cardPrice = document.createElement('span')
  cardPrice.className = 'book-card__price'
  cardPrice.textContent = `$${book.price}`

  const addButton = document.createElement('button')
  addButton.type = 'button'
  addButton.className = 'book-card__button'
  addButton.textContent = 'В корзину'
  addButton.addEventListener('click', (event) => {
    event.stopPropagation()
    onAddToCart?.(book)
  })

  cardFooter.append(cardPrice, addButton)
  cardBody.append(cardCategory, cardTitle, cardAuthor, cardFooter)
  card.append(imageWrapper, cardBody)

  return card
}
