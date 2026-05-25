import { memo, useCallback, useState } from 'react'
import { Box, IconButton, Stack, Tooltip } from '@mui/material'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import UndoIcon from '@mui/icons-material/Undo'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  cancelRowEdit,
  saveRowEdit,
  startRowEdit,
  undoRowChange,
  updateRowDraft,
} from '../../store/tableSlice'
import { selectRowEdits } from '../../store/selectors'
import { TABLE_COLUMNS } from '../../domain/constants/columns.config'
import { getColumnCellSx, tableRowSx } from '../shared/columnStyles'
import { tableStyles } from '@/app/theme/theme'
import { tokens } from '@/app/theme/tokens'
import type { Employee } from '../../domain/types/employee.types'
import type { EmployeeDraft } from '../../domain/types/employee.types'
import { EditableCell } from '../EditableCell/EditableCell'

type TableRowProps = {
  employee: Employee
  style?: React.CSSProperties
  rowIndex: number
}

function TableRowComponent({ employee, style, rowIndex }: TableRowProps) {
  const dispatch = useAppDispatch()
  const rowEdits = useAppSelector(selectRowEdits)
  const rowHistory = useAppSelector((s) => s.table.rowHistory)
  const [hovered, setHovered] = useState(false)
  const edit = rowEdits[employee.id]
  const isEditing = edit?.isEditing ?? false
  const canUndo = (rowHistory[employee.id]?.length ?? 0) > 0

  const handleDraftChange = useCallback(
    (field: keyof EmployeeDraft, value: string | number) => {
      dispatch(updateRowDraft({ id: employee.id, field, value }))
    },
    [dispatch, employee.id],
  )

  return (
    <Box
      component="div"
      role="row"
      aria-rowindex={rowIndex + 2}
      aria-selected={isEditing}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={style}
      sx={{
        ...tableStyles.row({ isEditing, isHovered: hovered }),
        ...tableRowSx,
      }}
    >
      {TABLE_COLUMNS.map((column) => (
        <Box key={column.id} role="cell" sx={getColumnCellSx(column)}>
          {column.id === 'actions' ? (
            <Stack direction="row" spacing={0.25} sx={{ justifyContent: 'center', width: '100%' }}>
              {!isEditing ? (
                <Tooltip title="Edit">
                  <IconButton
                    size="small"
                    onClick={() => dispatch(startRowEdit(employee.id))}
                    aria-label={`Edit ${employee.name}`}
                    sx={{
                      opacity: hovered ? 1 : 0.5,
                      color: tokens.color.textMuted,
                      '&:hover': { color: tokens.color.accent, bgcolor: 'transparent' },
                    }}
                  >
                    <EditOutlinedIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                </Tooltip>
              ) : (
                <>
                  <Tooltip title="Save">
                    <IconButton size="small" onClick={() => dispatch(saveRowEdit(employee.id))} aria-label="Save" color="primary">
                      <CheckIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Cancel">
                    <IconButton size="small" onClick={() => dispatch(cancelRowEdit(employee.id))} aria-label="Cancel">
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </>
              )}
              <Tooltip title="Undo">
                <span>
                  <IconButton size="small" disabled={!canUndo} onClick={() => dispatch(undoRowChange(employee.id))} aria-label="Undo">
                    <UndoIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                </span>
              </Tooltip>
            </Stack>
          ) : (
            <EditableCell
              column={column}
              employee={employee}
              isEditing={isEditing}
              draft={edit?.draft}
              error={edit?.errors[column.id]}
              onDraftChange={handleDraftChange}
            />
          )}
        </Box>
      ))}
    </Box>
  )
}

export const TableRow = memo(TableRowComponent)
