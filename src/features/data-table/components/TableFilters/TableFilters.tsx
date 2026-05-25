import { memo } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import { TABLE_COLUMNS } from '../../domain/constants/columns.config'
import type { TableFilters as FiltersType } from '../../domain/types/table.types'
import { tokens } from '@/app/theme/tokens'

type TableFiltersProps = {
  filters: FiltersType
  hasActiveFilters: boolean
  activeFilterCount: number
  onFilterChange: (field: string, value: string) => void
  onClearFilters: () => void
}

function TableFiltersComponent({
  filters,
  hasActiveFilters,
  activeFilterCount,
  onFilterChange,
  onClearFilters,
}: TableFiltersProps) {
  const filterableColumns = TABLE_COLUMNS.filter((c) => c.filterable && c.id !== 'actions')

  return (
    <Box
      component="section"
      aria-label="Filters"
      sx={{
        mb: 2,
        pb: 2,
        borderBottom: `1px solid ${tokens.color.border}`,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography variant="body2" sx={{ fontWeight: 500, color: tokens.color.text }}>
          Filters
          {activeFilterCount > 0 && (
            <Typography component="span" variant="body2" sx={{ color: tokens.color.textMuted, ml: 0.75 }}>
              ({activeFilterCount} active)
            </Typography>
          )}
        </Typography>
        <Button
          size="small"
          variant="text"
          color="inherit"
          onClick={onClearFilters}
          disabled={!hasActiveFilters}
          sx={{ color: tokens.color.textMuted, minWidth: 'auto' }}
        >
          Clear all
        </Button>
      </Box>
      <Box
        component="form"
        role="search"
        onSubmit={(e) => e.preventDefault()}
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr 1fr',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(5, 1fr)',
            lg: 'repeat(5, 1fr)',
            xl: 'repeat(9, 1fr)',
          },
          gap: 1.5,
        }}
      >
        {filterableColumns.map((column) => (
          <TextField
            key={column.id}
            size="small"
            label={column.label}
            value={filters[column.id] ?? ''}
            onChange={(e) => onFilterChange(column.id, e.target.value)}
            slotProps={{
              htmlInput: { 'aria-label': `Filter by ${column.label}` },
            }}
          />
        ))}
      </Box>
    </Box>
  )
}

export const TableFilters = memo(TableFiltersComponent)
