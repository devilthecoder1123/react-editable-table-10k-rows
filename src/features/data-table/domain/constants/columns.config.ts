import type { TableColumn } from '../types/table.types'

export const TABLE_COLUMNS: TableColumn[] = [
  { id: 'id', label: 'ID', type: 'readonly', flex: 0.7, minWidth: 72, sortable: true, filterable: true, editable: false },
  { id: 'name', label: 'Name', type: 'text', flex: 1.35, minWidth: 130, sortable: true, filterable: true, editable: true },
  { id: 'email', label: 'Email', type: 'text', flex: 2, minWidth: 140, sortable: true, filterable: true, editable: true },
  { id: 'department', label: 'Dept', type: 'text', flex: 1, minWidth: 88, sortable: true, filterable: true, editable: true },
  { id: 'role', label: 'Role', type: 'text', flex: 0.85, minWidth: 72, sortable: true, filterable: true, editable: true },
  {
    id: 'salary',
    label: 'Salary',
    type: 'number',
    flex: 0.9,
    minWidth: 84,
    sortable: true,
    filterable: true,
    editable: true,
    align: 'right',
  },
  {
    id: 'quantity',
    label: 'Qty',
    type: 'number',
    flex: 0.55,
    minWidth: 52,
    sortable: true,
    filterable: true,
    editable: true,
    align: 'center',
  },
  {
    id: 'status',
    label: 'Status',
    type: 'select',
    flex: 0.85,
    minWidth: 96,
    sortable: true,
    filterable: true,
    editable: true,
    options: [
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' },
      { value: 'on-leave', label: 'On Leave' },
    ],
  },
  { id: 'joinedAt', label: 'Joined', type: 'readonly', flex: 0.8, minWidth: 92, sortable: true, filterable: true, editable: false },
  { id: 'actions', label: 'Actions', type: 'readonly', flex: 0.7, minWidth: 108, sortable: false, filterable: false, editable: false, align: 'center' },
]

export const ROW_HEIGHT = 52
export const DEFAULT_PAGE_SIZE = 50
export const PAGE_SIZE_OPTIONS = [25, 50, 100, 200] as const
export const DATASET_SIZE = 10_000
