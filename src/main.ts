import './style.css'
import type { Book, CartItem } from './types'
import booksData from './data/books.json'
import { fetchAllBooks } from './data/api'
import { loadBooks } from './data/load-books'
import { cartStore } from './state/cart-store'
import { createHeader, updateActiveNav, updateCartCount } from './ui/header'
import { createAboutPage } from './ui/about'
import { createCartPage } from './ui/cart-page'
import {
  createCatalogLoading,
  createCatalogPage,
  showAddedToCartToast,
} from './ui/catalog'
import { createBookLoading, createBookPage } from './ui/book'

const app = document.querySelector<HTMLDivElement>('#app')!
app.replaceChildren()

const header = createHeader()
const main = document.createElement('main')
main.className = 'main'

app.append(header, main)

const FALLBACK_NOTICE =
  'Не удалось загрузить книги из Open Library, поэтому показан сохраненный каталог.'

let books: Book[] = []
let isLoading = true
let catalogNotice = ''

function getTotalCartItems(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

function handleAddToCart(book: Book): void {
  cartStore.addBook(book)
  showAddedToCartToast(book.title)
}

function renderCartCount(cart: CartItem[]): void {
  updateCartCount(header, getTotalCartItems(cart))
}

renderCartCount(cartStore.getCart())
cartStore.subscribe(renderCartCount)

function renderRoute(): void {
  const hash = window.location.hash || '#/about'
  const [, route, id] = hash.split('/')

  let activeRoute = '#/about'

  if (route === 'catalog') {
    main.replaceChildren(
      isLoading
        ? createCatalogLoading()
        : createCatalogPage(books, handleAddToCart, catalogNotice),
    )
    activeRoute = '#/catalog'
  } else if (route === 'cart') {
    main.replaceChildren(createCartPage())
    activeRoute = '#/cart'
  } else if (route === 'book' && id && isLoading) {
    main.replaceChildren(createBookLoading())
    activeRoute = '#/catalog'
  } else if (route === 'book' && id) {
    const decodedId = decodeURIComponent(id)
    const foundBook = books.find((item) => item.id === decodedId)

    main.replaceChildren(createBookPage(foundBook, handleAddToCart))
    activeRoute = '#/catalog'
  } else {
    main.replaceChildren(createAboutPage())
  }

  updateActiveNav(header, activeRoute)
}

window.addEventListener('hashchange', renderRoute)

renderRoute()

loadBooks(fetchAllBooks, booksData as Book[]).then((result) => {
  books = result.books
  catalogNotice = result.isFallback ? FALLBACK_NOTICE : ''
  isLoading = false

  const [, route] = window.location.hash.split('/')

  if (route === 'catalog' || route === 'book') {
    renderRoute()
  }
})
