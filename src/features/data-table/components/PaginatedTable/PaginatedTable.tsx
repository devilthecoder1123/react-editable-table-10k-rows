import { memo } from 'react'
import { Box } from '@mui/material'
import type { Employee } from '../../domain/types/employee.types'
import { TableRow } from '../TableRow/TableRow'

type PaginatedTableProps = {
  rows: Employee[]
}

function PaginatedTableComponent({ rows }: PaginatedTableProps) {
  return (
    <Box>
      {rows.map((employee, index) => (
        <TableRow key={employee.id} employee={employee} rowIndex={index} />
      ))}
    </Box>
  )
}

export const PaginatedTable = memo(PaginatedTableComponent)
