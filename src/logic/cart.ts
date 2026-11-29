import type { Book, CartItem } from '../types'

export function addToCart(cart: CartItem[], book: Book): CartItem[] {
  const isInCart = cart.some((item) => item.book.id === book.id)

  if (!isInCart) {
    return [...cart, { book, quantity: 1 }]
  }

  return increase(cart, book.id)
}

export function increase(cart: CartItem[], bookId: string): CartItem[] {
  return cart.map((item) =>
    item.book.id === bookId ? { ...item, quantity: item.quantity + 1 } : item,
  )
}

export function decrease(cart: CartItem[], bookId: string): CartItem[] {
  return cart.map((item) =>
    item.book.id === bookId
      ? { ...item, quantity: Math.max(1, item.quantity - 1) }
      : item,
  )
}

export function removeFromCart(cart: CartItem[], bookId: string): CartItem[] {
  return cart.filter((item) => item.book.id !== bookId)
}
