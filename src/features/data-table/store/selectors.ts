import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '@/store'
import { processTableRows, paginateRows } from '../domain/services/tableQuery.service'

const selectTableState = (state: RootState) => state.table

export const selectEmployees = createSelector(selectTableState, (s) => s.employees)
export const selectFilters = createSelector(selectTableState, (s) => s.filters)
export const selectSortConfigs = createSelector(selectTableState, (s) => s.sortConfigs)
export const selectViewMode = createSelector(selectTableState, (s) => s.viewMode)
export const selectPage = createSelector(selectTableState, (s) => s.page)
export const selectPageSize = createSelector(selectTableState, (s) => s.pageSize)
export const selectRowEdits = createSelector(selectTableState, (s) => s.rowEdits)

export const selectProcessedRows = createSelector(
  [selectEmployees, selectFilters, selectSortConfigs],
  (employees, filters, sortConfigs) => processTableRows(employees, filters, sortConfigs),
)

export const selectPaginatedRows = createSelector(
  [selectProcessedRows, selectPage, selectPageSize],
  (rows, page, pageSize) => paginateRows(rows, page, pageSize),
)

export const selectTotalPages = createSelector(
  [selectProcessedRows, selectPageSize],
  (rows, pageSize) => Math.max(1, Math.ceil(rows.length / pageSize)),
)

export const selectHasUnsavedChanges = createSelector(selectRowEdits, (edits) =>
  Object.values(edits).some((e) => e.isEditing),
)

export const selectUnsavedRowCount = createSelector(selectRowEdits, (edits) =>
  Object.values(edits).filter((e) => e.isEditing).length,
)
