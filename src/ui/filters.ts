import './filters.css'
import {
  type BookFilters,
  CATEGORIES,
  CATEGORY_LABELS,
  type Category,
} from '../types'
import type { SortOrder } from '../logic/sort'

export interface CatalogControlsState {
  filters: BookFilters
  sort: SortOrder
}

function parsePriceInput(value: string): number | null {
  const trimmed = value.trim()
  if (trimmed === '') {
    return null
  }

  const parsed = Number(trimmed)
  return Number.isNaN(parsed) ? null : parsed
}

export function createFiltersPanel(
  onChange: (state: CatalogControlsState) => void,
): HTMLElement {
  const form = document.createElement('form')
  form.className = 'filters'
  form.addEventListener('submit', (event) => {
    event.preventDefault()
  })

  const searchGroup = document.createElement('div')
  searchGroup.className = 'filters__group filters__group--search'

  const searchLabel = document.createElement('label')
  searchLabel.className = 'filters__label'
  searchLabel.textContent = 'Поиск'

  const searchInput = document.createElement('input')
  searchInput.type = 'search'
  searchInput.className = 'filters__input'
  searchInput.placeholder = 'Название книги...'

  searchLabel.append(searchInput)
  searchGroup.append(searchLabel)

  const categoryGroup = document.createElement('div')
  categoryGroup.className = 'filters__group'

  const categoryLabel = document.createElement('label')
  categoryLabel.className = 'filters__label'
  categoryLabel.textContent = 'Категория'

  const categorySelect = document.createElement('select')
  categorySelect.className = 'filters__select'

  const allOption = document.createElement('option')
  allOption.value = 'all'
  allOption.textContent = 'Все категории'
  categorySelect.append(allOption)

  CATEGORIES.forEach((cat) => {
    const option = document.createElement('option')
    option.value = cat
    option.textContent = CATEGORY_LABELS[cat]
    categorySelect.append(option)
  })

  categoryLabel.append(categorySelect)
  categoryGroup.append(categoryLabel)

  const minPriceGroup = document.createElement('div')
  minPriceGroup.className = 'filters__group filters__group--price'

  const minPriceLabel = document.createElement('label')
  minPriceLabel.className = 'filters__label'
  minPriceLabel.textContent = 'Цена от'

  const minPriceInput = document.createElement('input')
  minPriceInput.type = 'number'
  minPriceInput.min = '0'
  minPriceInput.className = 'filters__input'
  minPriceInput.placeholder = '0'

  minPriceLabel.append(minPriceInput)
  minPriceGroup.append(minPriceLabel)

  const maxPriceGroup = document.createElement('div')
  maxPriceGroup.className = 'filters__group filters__group--price'

  const maxPriceLabel = document.createElement('label')
  maxPriceLabel.className = 'filters__label'
  maxPriceLabel.textContent = 'Цена до'

  const maxPriceInput = document.createElement('input')
  maxPriceInput.type = 'number'
  maxPriceInput.min = '0'
  maxPriceInput.className = 'filters__input'
  maxPriceInput.placeholder = '100'

  maxPriceLabel.append(maxPriceInput)
  maxPriceGroup.append(maxPriceLabel)

  const sortGroup = document.createElement('div')
  sortGroup.className = 'filters__group'

  const sortLabel = document.createElement('label')
  sortLabel.className = 'filters__label'
  sortLabel.textContent = 'Сортировка'

  const sortSelect = document.createElement('select')
  sortSelect.className = 'filters__select'

  const sortOptions: { value: SortOrder; label: string }[] = [
    { value: 'default', label: 'По умолчанию' },
    { value: 'price-asc', label: 'Сначала дешевле' },
    { value: 'price-desc', label: 'Сначала дороже' },
  ]

  sortOptions.forEach(({ value, label }) => {
    const option = document.createElement('option')
    option.value = value
    option.textContent = label
    sortSelect.append(option)
  })

  sortLabel.append(sortSelect)
  sortGroup.append(sortLabel)

  const resetButton = document.createElement('button')
  resetButton.type = 'button'
  resetButton.className = 'filters__reset'
  resetButton.textContent = 'Сбросить'

  function emitChange(): void {
    onChange({
      filters: {
        search: searchInput.value,
        category: categorySelect.value as Category | 'all',
        minPrice: parsePriceInput(minPriceInput.value),
        maxPrice: parsePriceInput(maxPriceInput.value),
      },
      sort: sortSelect.value as SortOrder,
    })
  }

  searchInput.addEventListener('input', emitChange)
  categorySelect.addEventListener('change', emitChange)
  minPriceInput.addEventListener('input', emitChange)
  maxPriceInput.addEventListener('input', emitChange)
  sortSelect.addEventListener('change', emitChange)

  resetButton.addEventListener('click', () => {
    searchInput.value = ''
    categorySelect.value = 'all'
    minPriceInput.value = ''
    maxPriceInput.value = ''
    sortSelect.value = 'default'
    emitChange()
  })

  form.append(
    searchGroup,
    categoryGroup,
    minPriceGroup,
    maxPriceGroup,
    sortGroup,
    resetButton,
  )

  return form
}
