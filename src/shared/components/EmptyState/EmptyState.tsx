import { Box, Button, Typography } from '@mui/material'
import { tokens } from '@/app/theme/tokens'

type EmptyStateProps = {
  onClearFilters?: () => void
}

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <Box
      role="status"
      sx={{ py: 6, px: 3, textAlign: 'center' }}
    >
      <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
        No matching rows
      </Typography>
      <Typography variant="body2" sx={{ color: tokens.color.textMuted, mb: 2 }}>
        Try clearing or loosening your filters.
      </Typography>
      {onClearFilters && (
        <Button size="small" variant="outlined" onClick={onClearFilters}>
          Clear filters
        </Button>
      )}
    </Box>
  )
}
