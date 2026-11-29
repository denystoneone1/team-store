import './cart-page.css'
import { calculateTotal } from '../logic/total'
import { cartStore, type CartStore } from '../state/cart-store'
import type { CartItem } from '../types'

function createButton(
  text: string,
  label: string,
  onClick: () => void,
): HTMLButtonElement {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'cart__button'
  button.textContent = text
  button.setAttribute('aria-label', label)
  button.addEventListener('click', onClick)
  return button
}

function createCartRow(item: CartItem, store: CartStore): HTMLElement {
  const { book, quantity } = item

  const row = document.createElement('li')
  row.className = 'cart__row'
  row.dataset.bookId = book.id

  const info = document.createElement('div')
  info.className = 'cart__info'

  const title = document.createElement('p')
  title.className = 'cart__title'
  title.textContent = book.title

  const price = document.createElement('p')
  price.className = 'cart__price'
  price.textContent = `$${book.price} за шт.`

  info.append(title, price)

  const controls = document.createElement('div')
  controls.className = 'cart__controls'

  const quantityText = document.createElement('span')
  quantityText.className = 'cart__quantity'
  quantityText.textContent = String(quantity)

  const decreaseButton = createButton('-', 'Уменьшить количество', () =>
    store.decrease(book.id),
  )
  decreaseButton.disabled = quantity <= 1

  controls.append(
    decreaseButton,
    quantityText,
    createButton('+', 'Увеличить количество', () => store.increase(book.id)),
  )

  const rowTotal = document.createElement('p')
  rowTotal.className = 'cart__row-total'
  rowTotal.textContent = `$${calculateTotal([item]).subtotal}`

  const removeButton = createButton('Удалить', 'Удалить из корзины', () =>
    store.remove(book.id),
  )
  removeButton.classList.add('cart__button--remove')

  row.append(info, controls, rowTotal, removeButton)
  return row
}

function createEmptyMessage(): HTMLElement {
  const message = document.createElement('p')
  message.className = 'cart__empty'
  message.append('Корзина пуста. ')

  const link = document.createElement('a')
  link.href = '#/catalog'
  link.textContent = 'Перейти в каталог'

  message.append(link)
  return message
}

export function createCartPage(store: CartStore = cartStore): HTMLElement {
  const page = document.createElement('section')
  page.className = 'cart'

  const heading = document.createElement('h1')
  heading.className = 'cart__heading'
  heading.textContent = 'Корзина'

  const content = document.createElement('div')

  const total = document.createElement('p')
  total.className = 'cart__total'

  function render(cart: CartItem[]): void {
    if (cart.length === 0) {
      content.replaceChildren(createEmptyMessage())
    } else {
      const list = document.createElement('ul')
      list.className = 'cart__list'
      list.append(...cart.map((item) => createCartRow(item, store)))
      content.replaceChildren(list)
    }

    total.textContent = `Итого: $${calculateTotal(cart).total}`
  }

  const unsubscribe = store.subscribe((cart) => {
    if (!page.isConnected) {
      unsubscribe()
      return
    }
    render(cart)
  })

  render(store.getCart())
  page.append(heading, content, total)

  return page
}
