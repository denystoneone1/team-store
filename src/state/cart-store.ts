import { addToCart, decrease, increase, removeFromCart } from '../logic/cart'
import type { Book, CartItem } from '../types'
import { loadCart, saveCart } from './cart-storage'

type CartListener = (cart: CartItem[]) => void

export interface CartStore {
  getCart(): CartItem[]
  addBook(book: Book): void
  increase(bookId: string): void
  decrease(bookId: string): void
  remove(bookId: string): void
  subscribe(listener: CartListener): () => void
}

export function createCartStore(initialCart: CartItem[] = []): CartStore {
  let cart = initialCart
  const listeners = new Set<CartListener>()

  function setCart(nextCart: CartItem[]): void {
    cart = nextCart
    listeners.forEach((listener) => listener(cart))
  }

  return {
    getCart: () => cart,
    addBook: (book) => setCart(addToCart(cart, book)),
    increase: (bookId) => setCart(increase(cart, bookId)),
    decrease: (bookId) => setCart(decrease(cart, bookId)),
    remove: (bookId) => setCart(removeFromCart(cart, bookId)),
    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

export const cartStore = createCartStore(loadCart())

cartStore.subscribe((cart) => saveCart(cart))
