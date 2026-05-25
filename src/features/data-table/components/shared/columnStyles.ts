import type { SxProps, Theme } from '@mui/material'
import type { TableColumn } from '../../domain/types/table.types'

export function getColumnCellSx(column: TableColumn): SxProps<Theme> {
  return {
    flex: `${column.flex} 1 0`,
    minWidth: column.minWidth,
    width: 0,
    overflow: 'hidden',
    px: { xs: 0.75, sm: 1, md: 1.25 },
    py: 0.75,
    textAlign: column.align ?? 'left',
    display: 'flex',
    alignItems: 'center',
  }
}

export const tableRowSx: SxProps<Theme> = {
  width: '100%',
  boxSizing: 'border-box',
}
