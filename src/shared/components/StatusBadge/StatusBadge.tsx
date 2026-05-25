import { Box, Typography } from '@mui/material'
import type { Employee } from '@/features/data-table/domain/types/employee.types'

const STATUS: Record<Employee['status'], { label: string; dot: string }> = {
  active: { label: 'Active', dot: '#15803d' },
  inactive: { label: 'Inactive', dot: '#a8a8a4' },
  'on-leave': { label: 'On leave', dot: '#a16207' },
}

type StatusBadgeProps = {
  status: Employee['status']
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, dot } = STATUS[status]

  return (
    <Box
      component="span"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}
      aria-label={`Status: ${label}`}
    >
      <Box
        component="span"
        aria-hidden
        sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: dot, flexShrink: 0 }}
      />
      <Typography component="span" variant="body2" sx={{ fontSize: '0.8125rem', color: 'text.primary' }}>
        {label}
      </Typography>
    </Box>
  )
}
