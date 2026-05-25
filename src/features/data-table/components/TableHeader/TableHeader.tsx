import { memo } from 'react'
import { Box, Typography } from '@mui/material'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import { TABLE_COLUMNS } from '../../domain/constants/columns.config'
import { getColumnCellSx, tableRowSx } from '../shared/columnStyles'
import { tableStyles } from '@/app/theme/theme'
import { tokens } from '@/app/theme/tokens'
import type { EmployeeField } from '../../domain/types/employee.types'
import type { SortDirection } from '../../domain/types/table.types'

type TableHeaderProps = {
  getSortDirection: (field: EmployeeField) => SortDirection | null
  onSort: (field: EmployeeField) => void
}

function getAriaSort(direction: SortDirection | null): 'ascending' | 'descending' | 'none' | undefined {
  if (direction === 'asc') return 'ascending'
  if (direction === 'desc') return 'descending'
  return 'none'
}

function TableHeaderComponent({ getSortDirection, onSort }: TableHeaderProps) {
  return (
    <Box component="div" role="row" aria-rowindex={1} sx={{ ...tableStyles.header, ...tableRowSx }}>
      {TABLE_COLUMNS.map((column) => {
        const isSortable = column.sortable && column.id !== 'actions'
        const direction = isSortable ? getSortDirection(column.id as EmployeeField) : null

        return (
          <Box
            key={column.id}
            role="columnheader"
            aria-sort={isSortable ? getAriaSort(direction) : undefined}
            sx={getColumnCellSx(column)}
          >
            {isSortable ? (
              <Box
                component="button"
                type="button"
                onClick={() => onSort(column.id as EmployeeField)}
                aria-label={`Sort by ${column.label}, ${direction ?? 'not sorted'}`}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.35,
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  p: 0,
                  font: 'inherit',
                  color: direction ? tokens.color.accent : tokens.color.textMuted,
                  fontWeight: 500,
                  fontSize: '0.75rem',
                  width: '100%',
                  minWidth: 0,
                  textAlign: column.align ?? 'left',
                  justifyContent:
                    column.align === 'right' ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start',
                  '&:hover': { color: tokens.color.text },
                }}
              >
                {column.label}
                {direction === 'asc' && <ArrowUpwardIcon sx={{ fontSize: 14 }} />}
                {direction === 'desc' && <ArrowDownwardIcon sx={{ fontSize: 14 }} />}
              </Box>
            ) : (
              <Typography
                component="span"
                noWrap
                sx={{
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: tokens.color.textMuted,
                }}
              >
                {column.label}
              </Typography>
            )}
          </Box>
        )
      })}
    </Box>
  )
}

export const TableHeader = memo(TableHeaderComponent)
