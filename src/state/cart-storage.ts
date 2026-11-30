import { CATEGORIES, type Book, type CartItem, type Category } from '../types'

export const CART_STORAGE_KEY = 'team-store-cart'

type CartStorage = Pick<Storage, 'getItem' | 'setItem'>

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isBook(value: unknown): value is Book {
  return (
    isObject(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.author === 'string' &&
    CATEGORIES.includes(value.category as Category) &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price) &&
    value.price >= 0
  )
}

function isCartItem(value: unknown): value is CartItem {
  return (
    isObject(value) &&
    isBook(value.book) &&
    Number.isInteger(value.quantity) &&
    (value.quantity as number) >= 1
  )
}

export function loadCart(storage?: CartStorage): CartItem[] {
  try {
    const saved = (storage ?? localStorage).getItem(CART_STORAGE_KEY)

    if (saved === null) {
      return []
    }

    const data: unknown = JSON.parse(saved)
    return Array.isArray(data) ? data.filter(isCartItem) : []
  } catch {
    return []
  }
}

export function saveCart(cart: CartItem[], storage?: CartStorage): void {
  try {
    const target = storage ?? localStorage
    target.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  } catch {
    // Хранилище может быть недоступно или переполнено: корзина продолжит работать в памяти.
  }
}
