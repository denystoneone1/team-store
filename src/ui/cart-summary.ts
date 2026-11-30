import './cart-summary.css'
import { calculateTotal, isValidPromo } from '../logic/total'
import type { CartItem } from '../types'

export interface CartSummary {
  element: HTMLElement
  update(items: CartItem[]): void
}

function formatMoney(value: number): string {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`
}

function createLine(label: string, className: string): HTMLElement {
  const line = document.createElement('p')
  line.className = `cart-summary__line ${className}`

  const labelText = document.createElement('span')
  labelText.textContent = label

  const value = document.createElement('span')
  value.className = 'cart-summary__value'

  line.append(labelText, value)
  return line
}

function setLineValue(line: HTMLElement, text: string): void {
  line.querySelector('.cart-summary__value')!.textContent = text
}

export function createCartSummary(initialItems: CartItem[] = []): CartSummary {
  let items = initialItems
  let promo: string | undefined

  const element = document.createElement('div')
  element.className = 'cart-summary'

  const subtotalLine = createLine('Сумма', 'cart-summary__subtotal')
  const discountLine = createLine('Скидка', 'cart-summary__discount')
  const totalLine = createLine('Итого', 'cart-summary__total')

  const form = document.createElement('form')
  form.className = 'cart-summary__promo'

  const input = document.createElement('input')
  input.className = 'cart-summary__input'
  input.type = 'text'
  input.name = 'promo'
  input.placeholder = 'Промокод'
  input.setAttribute('aria-label', 'Промокод')

  const applyButton = document.createElement('button')
  applyButton.className = 'cart-summary__button'
  applyButton.type = 'submit'
  applyButton.textContent = 'Применить'

  const message = document.createElement('p')
  message.className = 'cart-summary__message'
  message.setAttribute('aria-live', 'polite')

  form.append(input, applyButton)
  element.append(subtotalLine, discountLine, totalLine, form, message)

  function render(): void {
    const { subtotal, discount, total } = calculateTotal(items, promo)

    setLineValue(subtotalLine, formatMoney(subtotal))
    setLineValue(discountLine, `-${formatMoney(discount)}`)
    discountLine.hidden = discount === 0
    setLineValue(totalLine, formatMoney(total))

    const isEmpty = items.length === 0
    form.hidden = isEmpty
    message.hidden = isEmpty
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const code = input.value.trim()

    message.classList.remove(
      'cart-summary__message--success',
      'cart-summary__message--error',
    )

    if (code === '') {
      promo = undefined
      message.textContent = ''
    } else if (isValidPromo(code)) {
      promo = code
      message.textContent = 'Промокод применен'
      message.classList.add('cart-summary__message--success')
    } else {
      promo = undefined
      message.textContent = 'Неизвестный промокод'
      message.classList.add('cart-summary__message--error')
    }

    render()
  })

  render()

  return {
    element,
    update(nextItems) {
      items = nextItems
      render()
    },
  }
}
