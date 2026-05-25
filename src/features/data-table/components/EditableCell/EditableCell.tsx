import { memo } from 'react'
import { Box, MenuItem, TextField, Tooltip, Typography } from '@mui/material'
import { tokens } from '@/app/theme/tokens'
import { StatusBadge } from '@/shared/components/StatusBadge/StatusBadge'
import { AvatarInitials } from '@/shared/components/AvatarInitials/AvatarInitials'
import type { Employee, EmployeeDraft, EmployeeField } from '../../domain/types/employee.types'
import type { TableColumn } from '../../domain/types/table.types'

type EditableCellProps = {
  column: TableColumn
  employee: Employee
  isEditing: boolean
  draft?: EmployeeDraft
  error?: string
  onDraftChange: (field: keyof EmployeeDraft, value: string | number) => void
}

function CellText({
  children,
  title,
  mono,
  accent,
}: {
  children: React.ReactNode
  title?: string
  mono?: boolean
  accent?: boolean
}) {
  const content = (
    <Typography
      variant="body2"
      noWrap
      sx={{
        width: '100%',
        minWidth: 0,
        fontFamily: mono ? tokens.font.mono : undefined,
        fontSize: mono ? '0.75rem' : undefined,
        color: accent ? tokens.color.accent : tokens.color.text,
        fontWeight: accent ? undefined : 400,
      }}
    >
      {children}
    </Typography>
  )

  if (title) {
    return (
      <Tooltip title={title}>
        {content}
      </Tooltip>
    )
  }
  return content
}

function formatDisplayValue(employee: Employee, field: EmployeeField): React.ReactNode {
  const value = employee[field]

  if (field === 'status') return <StatusBadge status={employee.status} />

  if (field === 'name') {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, width: '100%' }}>
        <AvatarInitials name={employee.name} />
        <Typography variant="body2" noWrap title={employee.name} sx={{ fontWeight: 500, minWidth: 0 }}>
          {employee.name}
        </Typography>
      </Box>
    )
  }

  if (field === 'email') {
    return <CellText title={String(value)} mono accent>{String(value)}</CellText>
  }

  if (field === 'id') {
    return <CellText mono>{String(value)}</CellText>
  }

  if (field === 'salary') {
    return (
      <Typography variant="body2" noWrap sx={{ width: '100%', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
        ${Number(value).toLocaleString()}
      </Typography>
    )
  }

  if (field === 'quantity') {
    return (
      <Typography variant="body2" sx={{ fontVariantNumeric: 'tabular-nums', color: tokens.color.textMuted }}>
        {String(value)}
      </Typography>
    )
  }

  return <CellText title={String(value)}>{String(value)}</CellText>
}

function EditableCellComponent({
  column,
  employee,
  isEditing,
  draft,
  error,
  onDraftChange,
}: EditableCellProps) {
  if (column.id === 'actions' || !column.editable) {
    return <Box sx={{ width: '100%', minWidth: 0 }}>{formatDisplayValue(employee, column.id as EmployeeField)}</Box>
  }

  const field = column.id as keyof EmployeeDraft

  if (!isEditing) {
    return <Box sx={{ width: '100%', minWidth: 0 }}>{formatDisplayValue(employee, field as EmployeeField)}</Box>
  }

  if (column.type === 'select' && column.options) {
    return (
      <TextField
        select
        size="small"
        fullWidth
        value={draft?.[field] ?? employee[field as EmployeeField]}
        onChange={(e) => onDraftChange(field, e.target.value)}
        error={Boolean(error)}
        helperText={error}
      >
        {column.options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>
    )
  }

  return (
    <TextField
      size="small"
      fullWidth
      type={column.type === 'number' ? 'number' : 'text'}
      value={draft?.[field] ?? ''}
      onChange={(e) => {
        const raw = e.target.value
        onDraftChange(field, column.type === 'number' ? Number(raw) : raw)
      }}
      error={Boolean(error)}
      helperText={error}
    />
  )
}

export const EditableCell = memo(EditableCellComponent)
