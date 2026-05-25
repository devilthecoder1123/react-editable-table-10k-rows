import { useCallback, useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  clearFilters,
  setFilter,
  setPage,
  setPageSize,
  setViewMode,
  toggleColumnSort,
} from '../store/tableSlice'
import {
  selectFilters,
  selectPage,
  selectPageSize,
  selectProcessedRows,
  selectPaginatedRows,
  selectSortConfigs,
  selectTotalPages,
  selectViewMode,
  selectUnsavedRowCount,
} from '../store/selectors'
import { hasActiveFilters } from '../domain/services/tableQuery.service'
import { exportEmployeesToCsv } from '../domain/services/csvExport.service'
import type { EmployeeField } from '../domain/types/employee.types'
import type { ViewMode } from '../domain/types/table.types'

export function useDataTable() {
  const dispatch = useAppDispatch()
  const processedRows = useAppSelector(selectProcessedRows)
  const paginatedRows = useAppSelector(selectPaginatedRows)
  const filters = useAppSelector(selectFilters)
  const sortConfigs = useAppSelector(selectSortConfigs)
  const viewMode = useAppSelector(selectViewMode)
  const page = useAppSelector(selectPage)
  const pageSize = useAppSelector(selectPageSize)
  const totalPages = useAppSelector(selectTotalPages)
  const unsavedCount = useAppSelector(selectUnsavedRowCount)

  const displayRows = viewMode === 'virtual' ? processedRows : paginatedRows

  const actions = useMemo(
    () => ({
      setFilter: (field: string, value: string) => dispatch(setFilter({ field, value })),
      clearFilters: () => dispatch(clearFilters()),
      toggleSort: (field: EmployeeField) => dispatch(toggleColumnSort(field)),
      setViewMode: (mode: ViewMode) => dispatch(setViewMode(mode)),
      setPage: (p: number) => dispatch(setPage(p)),
      setPageSize: (size: number) => dispatch(setPageSize(size)),
      exportCsv: () => exportEmployeesToCsv(processedRows),
    }),
    [dispatch, processedRows],
  )

  const getSortDirection = useCallback(
    (field: EmployeeField) => sortConfigs.find((s) => s.field === field)?.direction ?? null,
    [sortConfigs],
  )

  return {
    displayRows,
    processedRows,
    filters,
    viewMode,
    page,
    pageSize,
    totalPages,
    unsavedCount,
    hasActiveFilters: hasActiveFilters(filters),
    getSortDirection,
    ...actions,
  }
}
