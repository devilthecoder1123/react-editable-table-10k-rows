import { useCallback, useMemo, useRef, useState } from 'react'
import { Alert, Box, Snackbar, Typography } from '@mui/material'
import { useAppDispatch } from '@/store/hooks'
import { useElementHeight } from '@/shared/hooks/useElementHeight'
import { regenerateData } from '../../store/tableSlice'
import { useDataTable } from '../../hooks/useDataTable'
import { useUnsavedChangesGuard } from '../../hooks/useUnsavedChangesGuard'
import { tableStyles } from '@/app/theme/theme'
import { tokens } from '@/app/theme/tokens'
import { AppLayout } from '@/app/layout/AppLayout'
import { ConfirmDialog } from '@/shared/components/ConfirmDialog/ConfirmDialog'
import { EmptyState } from '@/shared/components/EmptyState/EmptyState'
import { TableToolbar } from '../TableToolbar/TableToolbar'
import { TableFilters } from '../TableFilters/TableFilters'
import { TableHeader } from '../TableHeader/TableHeader'
import { VirtualizedTable } from '../VirtualizedTable/VirtualizedTable'
import { PaginatedTable } from '../PaginatedTable/PaginatedTable'

export function DataTablePage() {
  const dispatch = useAppDispatch()
  const tableBodyRef = useRef<HTMLDivElement>(null)
  const [resetDialogOpen, setResetDialogOpen] = useState(false)
  const [snackbar, setSnackbar] = useState<string | null>(null)

  const listHeight = useElementHeight(tableBodyRef, 480)

  const {
    displayRows,
    processedRows,
    filters,
    viewMode,
    page,
    pageSize,
    totalPages,
    unsavedCount,
    hasActiveFilters,
    getSortDirection,
    setFilter,
    clearFilters,
    toggleSort,
    setViewMode,
    setPage,
    setPageSize,
    exportCsv,
  } = useDataTable()

  const { hasUnsavedChanges } = useUnsavedChangesGuard()

  const activeFilterCount = useMemo(
    () => Object.values(filters).filter((v) => v.trim() !== '').length,
    [filters],
  )

  const handleRegenerate = useCallback(() => {
    if (hasUnsavedChanges) {
      setResetDialogOpen(true)
      return
    }
    dispatch(regenerateData())
    setSnackbar('Data reset')
  }, [dispatch, hasUnsavedChanges])

  const confirmRegenerate = useCallback(() => {
    dispatch(regenerateData())
    setResetDialogOpen(false)
    setSnackbar('Data reset')
  }, [dispatch])

  const isEmpty = displayRows.length === 0

  return (
    <AppLayout>
      <Box
        sx={{
          width: '100%',
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          bgcolor: tokens.color.surface,
          border: `1px solid ${tokens.color.border}`,
          borderRadius: `${tokens.radius.md}px`,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ flexShrink: 0, px: { xs: 2, md: 2.5 }, pt: 2 }}>
          <TableToolbar
            totalRows={processedRows.length}
            displayedCount={displayRows.length}
            viewMode={viewMode}
            page={page}
            totalPages={totalPages}
            pageSize={pageSize}
            unsavedCount={unsavedCount}
            onViewModeChange={setViewMode}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            onExport={() => {
              exportCsv()
              setSnackbar('CSV downloaded')
            }}
            onRegenerate={handleRegenerate}
          />

          {hasUnsavedChanges && (
            <Alert severity="warning" sx={{ mb: 2, py: 0.5 }}>
              Unsaved row edits — save or cancel before you leave.
            </Alert>
          )}

          <TableFilters
            filters={filters}
            hasActiveFilters={hasActiveFilters}
            activeFilterCount={activeFilterCount}
            onFilterChange={setFilter}
            onClearFilters={clearFilters}
          />
        </Box>

        <Box
          role="table"
          aria-label="Employee data"
          aria-rowcount={isEmpty ? 1 : displayRows.length + 1}
          sx={{
            ...tableStyles.surface,
            flex: 1,
            minHeight: 0,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 0,
            borderLeft: 'none',
            borderRight: 'none',
          }}
        >
          <TableHeader getSortDirection={getSortDirection} onSort={toggleSort} />

          <Box
            ref={tableBodyRef}
            className="table-scroll-y"
            sx={{
              flex: 1,
              minHeight: 200,
              width: '100%',
              overflowX: 'hidden',
              overflowY: viewMode === 'virtual' ? 'hidden' : 'auto',
            }}
          >
            {isEmpty ? (
              <EmptyState onClearFilters={hasActiveFilters ? clearFilters : undefined} />
            ) : viewMode === 'virtual' ? (
              <VirtualizedTable rows={displayRows} height={listHeight} />
            ) : (
              <PaginatedTable rows={displayRows} />
            )}
          </Box>
        </Box>

        {!isEmpty && (
          <Box
            sx={{
              flexShrink: 0,
              px: 2.5,
              py: 1,
              borderTop: `1px solid ${tokens.color.border}`,
              bgcolor: tokens.color.bg,
            }}
          >
            <Typography variant="caption">
              {viewMode === 'virtual' ? 'Virtual scroll' : `Page ${page} of ${totalPages}`}
              {' · '}
              {displayRows.length.toLocaleString()} rows in view
            </Typography>
          </Box>
        )}
      </Box>

      <ConfirmDialog
        open={resetDialogOpen}
        title="Discard edits?"
        message="Resetting will reload 10,000 rows and drop any unsaved changes."
        confirmLabel="Reset"
        onConfirm={confirmRegenerate}
        onCancel={() => setResetDialogOpen(false)}
      />

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={3000}
        onClose={() => setSnackbar(null)}
        message={snackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </AppLayout>
  )
}
