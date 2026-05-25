import type { Employee, EmployeeField } from '../types/employee.types'
import type { SortConfig, TableFilters } from '../types/table.types'

function getFieldValue(employee: Employee, field: EmployeeField): string | number {
  const value = employee[field]
  if (typeof value === 'number') return value
  return String(value).toLowerCase()
}

function compareValues(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b
  }
  return String(a).localeCompare(String(b))
}

export function applyFilters(rows: Employee[], filters: TableFilters): Employee[] {
  const activeFilters = Object.entries(filters).filter(([, value]) => value.trim() !== '')

  if (activeFilters.length === 0) {
    return rows
  }

  return rows.filter((row) =>
    activeFilters.every(([field, filterValue]) => {
      const raw = row[field as EmployeeField]
      const normalized = String(raw).toLowerCase()
      const query = filterValue.trim().toLowerCase()

      if (typeof raw === 'number') {
        return String(raw).includes(query) || normalized.includes(query)
      }

      return normalized.includes(query)
    }),
  )
}

export function applySorting(rows: Employee[], sortConfigs: SortConfig[]): Employee[] {
  if (sortConfigs.length === 0) {
    return rows
  }

  return [...rows].sort((a, b) => {
    for (const { field, direction } of sortConfigs) {
      const comparison = compareValues(getFieldValue(a, field), getFieldValue(b, field))
      if (comparison !== 0) {
        return direction === 'asc' ? comparison : -comparison
      }
    }
    return 0
  })
}

export function paginateRows<T>(rows: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize
  return rows.slice(start, start + pageSize)
}

export function processTableRows(
  rows: Employee[],
  filters: TableFilters,
  sortConfigs: SortConfig[],
): Employee[] {
  const filtered = applyFilters(rows, filters)
  return applySorting(filtered, sortConfigs)
}

export function toggleSort(
  current: SortConfig[],
  field: EmployeeField,
): SortConfig[] {
  const existing = current.find((s) => s.field === field)

  if (!existing) {
    return [...current, { field, direction: 'asc' }]
  }

  if (existing.direction === 'asc') {
    return current.map((s) => (s.field === field ? { ...s, direction: 'desc' as const } : s))
  }

  return current.filter((s) => s.field !== field)
}

export function hasActiveFilters(filters: TableFilters): boolean {
  return Object.values(filters).some((value) => value.trim() !== '')
}
