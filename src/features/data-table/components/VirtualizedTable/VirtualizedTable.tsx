import { memo, useMemo } from 'react'
import { Box } from '@mui/material'
import { List, type RowComponentProps } from 'react-window'
import { ROW_HEIGHT } from '../../domain/constants/columns.config'
import type { Employee } from '../../domain/types/employee.types'
import { TableRow } from '../TableRow/TableRow'

type VirtualRowProps = {
  rows: Employee[]
}

type VirtualRowComponentProps = RowComponentProps<VirtualRowProps>

function VirtualRow({ index, style, rows }: VirtualRowComponentProps) {
  const employee = rows[index]
  return (
    <TableRow
      employee={employee}
      style={{ ...style, width: '100%', left: 0, right: 0 }}
      rowIndex={index}
    />
  )
}

type VirtualizedTableProps = {
  rows: Employee[]
  height: number
}

function VirtualizedTableComponent({ rows, height }: VirtualizedTableProps) {
  const rowProps = useMemo(() => ({ rows }), [rows])

  return (
    <Box sx={{ width: '100%' }}>
      <List<VirtualRowProps>
        rowCount={rows.length}
        rowHeight={ROW_HEIGHT}
        rowComponent={VirtualRow}
        rowProps={rowProps}
        style={{ height, width: '100%' }}
        overscanCount={6}
      />
    </Box>
  )
}

export const VirtualizedTable = memo(VirtualizedTableComponent)
