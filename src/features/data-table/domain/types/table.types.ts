import type { EmployeeField } from './employee.types'

export type ColumnType = 'text' | 'number' | 'select' | 'readonly'

export type TableColumn = {
  id: EmployeeField | 'actions'
  label: string
  type: ColumnType
  /** Flex grow weight — columns share 100% of table width */
  flex: number
  /** Minimum width in px before column stops shrinking */
  minWidth: number
  sortable?: boolean
  filterable?: boolean
  editable?: boolean
  align?: 'left' | 'right' | 'center'
  options?: { value: string; label: string }[]
}

export type SortDirection = 'asc' | 'desc'

export type SortConfig = {
  field: EmployeeField
  direction: SortDirection
}

export type ViewMode = 'virtual' | 'pagination'

export type TableFilters = Record<string, string>
