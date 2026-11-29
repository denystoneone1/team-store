import './style.css'
import type { Book, CartItem } from './types'
import booksData from './data/books.json'
import { cartStore } from './state/cart-store'
import { createHeader, updateActiveNav, updateCartCount } from './ui/header'
import { createAboutPage } from './ui/about'
import { createCartPage } from './ui/cart-page'
import { createCatalogPage, showAddedToCartToast } from './ui/catalog'
import { createBookPage } from './ui/book'

const app = document.querySelector<HTMLDivElement>('#app')!
app.replaceChildren()

const header = createHeader()
const main = document.createElement('main')
main.className = 'main'

app.append(header, main)

const books: Book[] = booksData as Book[]

function getTotalCartItems(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

function handleAddToCart(book: Book): void {
  cartStore.addBook(book)
  showAddedToCartToast(book.title)
}

cartStore.subscribe((cart) => {
  updateCartCount(header, getTotalCartItems(cart))
})

function createSection(titleText: string): HTMLElement {
  const section = document.createElement('section')
  const title = document.createElement('h1')
  title.textContent = titleText

  section.append(title)
  return section
}

function renderRoute(): void {
  const hash = window.location.hash || '#/about'
  const [, route, id] = hash.split('/')

  let activeRoute = '#/about'

  if (route === 'catalog') {
    main.replaceChildren(createCatalogPage(books, handleAddToCart))
    activeRoute = '#/catalog'
  } else if (route === 'cart') {
    main.replaceChildren(createCartPage())
    activeRoute = '#/cart'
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
