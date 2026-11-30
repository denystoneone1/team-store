import { describe, expect, it, vi } from 'vitest'
import type { Book } from '../types'
import { createCartStore } from './cart-store'

const dune: Book = {
  id: 'OL1W',
  title: 'Dune',
  author: 'Frank Herbert',
  category: 'science_fiction',
  price: 35,
}

const hobbit: Book = {
  id: 'OL2W',
  title: 'The Hobbit',
  author: 'J. R. R. Tolkien',
  category: 'fantasy',
  price: 21,
}

describe('createCartStore', () => {
  it('starts with an empty cart', () => {
    expect(createCartStore().getCart()).toEqual([])
  })

  it('starts with the given cart', () => {
    const store = createCartStore([{ book: dune, quantity: 2 }])
    expect(store.getCart()).toEqual([{ book: dune, quantity: 2 }])
  })

  it('adds a book and increases its quantity on a repeated add', () => {
    const store = createCartStore()
    store.addBook(dune)
    store.addBook(hobbit)
    store.addBook(dune)
    expect(store.getCart()).toEqual([
      { book: dune, quantity: 2 },
      { book: hobbit, quantity: 1 },
    ])
  })

  it('increases and decreases the quantity', () => {
    const store = createCartStore([{ book: dune, quantity: 1 }])
    store.increase(dune.id)
    store.increase(dune.id)
    store.decrease(dune.id)
    expect(store.getCart()).toEqual([{ book: dune, quantity: 2 }])
  })

  it('does not decrease the quantity below 1', () => {
    const store = createCartStore([{ book: dune, quantity: 1 }])
    store.decrease(dune.id)
    expect(store.getCart()).toEqual([{ book: dune, quantity: 1 }])
  })

  it('removes a book', () => {
    const store = createCartStore([
      { book: dune, quantity: 1 },
      { book: hobbit, quantity: 3 },
    ])
    store.remove(dune.id)
    expect(store.getCart()).toEqual([{ book: hobbit, quantity: 3 }])
  })

  it('notifies subscribers with the new cart', () => {
    const store = createCartStore()
    const listener = vi.fn()
    store.subscribe(listener)
    store.addBook(dune)
    expect(listener).toHaveBeenCalledTimes(1)
    expect(listener).toHaveBeenCalledWith([{ book: dune, quantity: 1 }])
  })

  it('stops notifying after unsubscribe', () => {
    const store = createCartStore()
    const listener = vi.fn()
    const unsubscribe = store.subscribe(listener)
    unsubscribe()
    store.addBook(dune)
    expect(listener).not.toHaveBeenCalled()
  })

  it('does not change the cart that was returned before', () => {
    const store = createCartStore()
    store.addBook(dune)
    const before = store.getCart()
    store.addBook(dune)
    expect(before).toEqual([{ book: dune, quantity: 1 }])
    expect(store.getCart()).toEqual([{ book: dune, quantity: 2 }])
  })

  it('keeps separate stores independent', () => {
    const first = createCartStore()
    const second = createCartStore()
    first.addBook(dune)
    expect(second.getCart()).toEqual([])
  })
})
