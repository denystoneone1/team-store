import { describe, expect, it } from 'vitest'
import type { Book, CartItem } from '../types'
import { CART_STORAGE_KEY, loadCart, saveCart } from './cart-storage'

const dune: Book = {
  id: 'OL1W',
  title: 'Dune',
  author: 'Frank Herbert',
  category: 'science_fiction',
  price: 35,
}

function createStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value)
    },
  }
}

function storageWith(saved: unknown) {
  return createStorage({ [CART_STORAGE_KEY]: JSON.stringify(saved) })
}

describe('loadCart', () => {
  it('returns an empty cart when nothing is saved', () => {
    expect(loadCart(createStorage())).toEqual([])
  })

  it('returns the saved cart', () => {
    const cart: CartItem[] = [{ book: dune, quantity: 2 }]
    expect(loadCart(storageWith(cart))).toEqual(cart)
  })

  it('returns an empty cart for broken JSON', () => {
    const storage = createStorage({ [CART_STORAGE_KEY]: '[{"book":' })
    expect(loadCart(storage)).toEqual([])
  })

  it('returns an empty cart when the saved value is not an array', () => {
    expect(loadCart(storageWith({ book: dune, quantity: 1 }))).toEqual([])
    expect(loadCart(storageWith('cart'))).toEqual([])
    expect(loadCart(storageWith(null))).toEqual([])
  })

  it('skips items in an old or wrong format and keeps valid ones', () => {
    const saved = [
      { bookId: 'OL1W', quantity: 1 },
      { book: { ...dune, price: '35' }, quantity: 1 },
      { book: { ...dune, category: 'poetry' }, quantity: 1 },
      { book: dune, quantity: 0 },
      { book: dune, quantity: 1.5 },
      null,
      { book: dune, quantity: 3 },
    ]
    expect(loadCart(storageWith(saved))).toEqual([{ book: dune, quantity: 3 }])
  })

  it('returns an empty cart when the storage throws', () => {
    const storage = {
      getItem: () => {
        throw new Error('Access denied')
      },
      setItem: () => {},
    }
    expect(loadCart(storage)).toEqual([])
  })
})

describe('saveCart', () => {
  it('saves the cart so it can be loaded back', () => {
    const storage = createStorage()
    const cart: CartItem[] = [{ book: dune, quantity: 2 }]

    saveCart(cart, storage)

    expect(loadCart(storage)).toEqual(cart)
  })

  it('does not throw when the storage is full', () => {
    const storage = {
      getItem: () => null,
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    }
    expect(() => saveCart([{ book: dune, quantity: 1 }], storage)).not.toThrow()
  })
})
