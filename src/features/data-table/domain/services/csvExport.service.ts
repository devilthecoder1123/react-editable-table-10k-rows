import type { Employee } from '../types/employee.types'
import { TABLE_COLUMNS } from '../constants/columns.config'

function escapeCsvValue(value: string | number): string {
  const str = String(value)
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function exportEmployeesToCsv(rows: Employee[], filename = 'employees.csv'): void {
  const exportColumns = TABLE_COLUMNS.filter((col) => col.id !== 'actions')
  const headers = exportColumns.map((col) => col.label).join(',')
  const body = rows
    .map((row) =>
      exportColumns
        .map((col) => {
          if (col.id === 'actions') return ''
          return escapeCsvValue(row[col.id as keyof Employee] as string | number)
        })
        .join(','),
    )
    .join('\n')

  const csv = `${headers}\n${body}`
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
