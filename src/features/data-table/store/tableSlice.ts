import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Employee, EmployeeDraft, EmployeeField } from '../domain/types/employee.types'
import type { SortConfig, TableFilters, ViewMode } from '../domain/types/table.types'
import { DEFAULT_PAGE_SIZE } from '../domain/constants/columns.config'
import { toggleSort } from '../domain/services/tableQuery.service'
import {
  hasValidationErrors,
  mergeEmployeeWithDraft,
  validateEmployeeDraft,
} from '../domain/services/rowValidation.service'
import { generateMockEmployees } from '../data/mockEmployees'

export type RowEditState = {
  draft: EmployeeDraft
  isEditing: boolean
  errors: Record<string, string>
}

export type TableState = {
  employees: Employee[]
  rowEdits: Record<string, RowEditState>
  rowHistory: Record<string, Employee[]>
  filters: TableFilters
  sortConfigs: SortConfig[]
  viewMode: ViewMode
  page: number
  pageSize: number
}

const initialState: TableState = {
  employees: generateMockEmployees(),
  rowEdits: {},
  rowHistory: {},
  filters: {},
  sortConfigs: [],
  viewMode: 'virtual',
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
}

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<{ field: string; value: string }>) {
      state.filters[action.payload.field] = action.payload.value
      state.page = 1
    },
    clearFilters(state) {
      state.filters = {}
      state.page = 1
    },
    toggleColumnSort(state, action: PayloadAction<EmployeeField>) {
      state.sortConfigs = toggleSort(state.sortConfigs, action.payload)
      state.page = 1
    },
    setViewMode(state, action: PayloadAction<ViewMode>) {
      state.viewMode = action.payload
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload
      state.page = 1
    },
    startRowEdit(state, action: PayloadAction<string>) {
      const id = action.payload
      const employee = state.employees.find((e) => e.id === id)
      if (!employee) return

      state.rowEdits[id] = {
        isEditing: true,
        draft: {
          name: employee.name,
          email: employee.email,
          department: employee.department,
          role: employee.role,
          salary: employee.salary,
          quantity: employee.quantity,
          status: employee.status,
        },
        errors: {},
      }
    },
    updateRowDraft(
      state,
      action: PayloadAction<{ id: string; field: keyof EmployeeDraft; value: string | number }>,
    ) {
      const { id, field, value } = action.payload
      const edit = state.rowEdits[id]
      if (!edit) return

      edit.draft[field] = value as never
      const errors = validateEmployeeDraft(edit.draft)
      edit.errors = errors as Record<string, string>
    },
    cancelRowEdit(state, action: PayloadAction<string>) {
      delete state.rowEdits[action.payload]
    },
    saveRowEdit(state, action: PayloadAction<string>) {
      const id = action.payload
      const edit = state.rowEdits[id]
      const index = state.employees.findIndex((e) => e.id === id)
      if (!edit || index === -1) return

      const errors = validateEmployeeDraft(edit.draft)
      if (hasValidationErrors(errors)) {
        edit.errors = errors as Record<string, string>
        return
      }

      const current = state.employees[index]
      if (!state.rowHistory[id]) {
        state.rowHistory[id] = []
      }
      state.rowHistory[id].push({ ...current })

      state.employees[index] = mergeEmployeeWithDraft(current, edit.draft)
      delete state.rowEdits[id]
    },
    undoRowChange(state, action: PayloadAction<string>) {
      const id = action.payload
      const history = state.rowHistory[id]
      if (!history || history.length === 0) return

      const previous = history.pop()!
      const index = state.employees.findIndex((e) => e.id === id)
      if (index !== -1) {
        state.employees[index] = previous
      }
      delete state.rowEdits[id]
    },
    regenerateData(state) {
      state.employees = generateMockEmployees()
      state.rowEdits = {}
      state.rowHistory = {}
      state.filters = {}
      state.sortConfigs = []
      state.page = 1
    },
  },
})

export const {
  setFilter,
  clearFilters,
  toggleColumnSort,
  setViewMode,
  setPage,
  setPageSize,
  startRowEdit,
  updateRowDraft,
  cancelRowEdit,
  saveRowEdit,
  undoRowChange,
  regenerateData,
} = tableSlice.actions

export const tableReducer = tableSlice.reducer
