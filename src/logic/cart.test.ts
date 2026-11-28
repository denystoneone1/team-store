import { describe, expect, it } from 'vitest'
import type { Book, CartItem } from '../types'
import { addToCart, decrease, increase, removeFromCart } from './cart'

function makeBook(id: string): Book {
  return {
    id,
    title: `Book ${id}`,
    author: 'Test author',
    category: 'fantasy',
    price: 500,
  }
}

const bookA = makeBook('a')
const bookB = makeBook('b')

describe('addToCart', () => {
  it('adds a book to an empty cart with quantity 1', () => {
    expect(addToCart([], bookA)).toEqual([{ book: bookA, quantity: 1 }])
  })

  it('adds a new book as a new line at the end', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 2 }]

    expect(addToCart(cart, bookB)).toEqual([
      { book: bookA, quantity: 2 },
      { book: bookB, quantity: 1 },
    ])
  })

  it('increases quantity when the book is already in the cart', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]

    expect(addToCart(cart, bookA)).toEqual([{ book: bookA, quantity: 2 }])
  })

  it('does not change the original cart', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]
    const copy = structuredClone(cart)

    addToCart(cart, bookA)
    addToCart(cart, bookB)

    expect(cart).toEqual(copy)
  })
})

describe('increase', () => {
  it('increases quantity of the chosen book only', () => {
    const cart: CartItem[] = [
      { book: bookA, quantity: 1 },
      { book: bookB, quantity: 1 },
    ]

    expect(increase(cart, 'a')).toEqual([
      { book: bookA, quantity: 2 },
      { book: bookB, quantity: 1 },
    ])
  })

  it('returns the same items for an unknown book', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]

    expect(increase(cart, 'unknown')).toEqual(cart)
  })

  it('does not change the original cart', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]

    increase(cart, 'a')

    expect(cart[0].quantity).toBe(1)
  })
})

describe('decrease', () => {
  it('decreases quantity by 1', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 3 }]

    expect(decrease(cart, 'a')).toEqual([{ book: bookA, quantity: 2 }])
  })

  it('does not go below 1', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]

    expect(decrease(cart, 'a')).toEqual([{ book: bookA, quantity: 1 }])
  })

  it('returns the same items for an unknown book', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 2 }]

    expect(decrease(cart, 'unknown')).toEqual(cart)
  })

  it('does not change the original cart', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 3 }]

    decrease(cart, 'a')

    expect(cart[0].quantity).toBe(3)
  })
})

describe('removeFromCart', () => {
  it('removes the chosen book and keeps the others', () => {
    const cart: CartItem[] = [
      { book: bookA, quantity: 1 },
      { book: bookB, quantity: 2 },
    ]

    expect(removeFromCart(cart, 'a')).toEqual([{ book: bookB, quantity: 2 }])
  })

  it('returns an empty cart after removing the last book', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]

    expect(removeFromCart(cart, 'a')).toEqual([])
  })

  it('returns the same items for an unknown book', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]

    expect(removeFromCart(cart, 'unknown')).toEqual(cart)
  })

  it('does not change the original cart', () => {
    const cart: CartItem[] = [{ book: bookA, quantity: 1 }]

    removeFromCart(cart, 'a')

    expect(cart).toHaveLength(1)
  })
})
