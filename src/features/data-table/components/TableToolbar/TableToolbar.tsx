import {
  Box,
  Button,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import FileDownloadIcon from '@mui/icons-material/FileDownload'
import RefreshIcon from '@mui/icons-material/Refresh'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { PAGE_SIZE_OPTIONS } from '../../domain/constants/columns.config'
import type { ViewMode } from '../../domain/types/table.types'
import { tokens } from '@/app/theme/tokens'

type TableToolbarProps = {
  totalRows: number
  displayedCount: number
  viewMode: ViewMode
  page: number
  totalPages: number
  pageSize: number
  unsavedCount: number
  onViewModeChange: (mode: ViewMode) => void
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  onExport: () => void
  onRegenerate: () => void
}

export function TableToolbar({
  totalRows,
  displayedCount,
  viewMode,
  page,
  totalPages,
  pageSize,
  unsavedCount,
  onViewModeChange,
  onPageChange,
  onPageSizeChange,
  onExport,
  onRegenerate,
}: TableToolbarProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'stretch', md: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        pb: 2,
        mb: 2,
        borderBottom: `1px solid ${tokens.color.border}`,
      }}
    >
      <Typography variant="body2" sx={{ color: tokens.color.textMuted }}>
        <Box component="span" sx={{ color: tokens.color.text, fontWeight: 500 }}>
          {totalRows.toLocaleString()}
        </Box>
        {' '}
        {totalRows === 1 ? 'row' : 'rows'}
        {totalRows !== displayedCount && (
          <>
            {' · '}
            showing {displayedCount.toLocaleString()}
          </>
        )}
        {unsavedCount > 0 && (
          <Box component="span" sx={{ color: '#a16207', ml: 0.5 }}>
            · {unsavedCount} unsaved
          </Box>
        )}
      </Typography>

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={viewMode}
          onChange={(_, value: ViewMode | null) => value && onViewModeChange(value)}
          aria-label="View mode"
        >
          <ToggleButton value="virtual">Scroll</ToggleButton>
          <ToggleButton value="pagination">Pages</ToggleButton>
        </ToggleButtonGroup>

        {viewMode === 'pagination' && (
          <>
            <FormControl size="small" sx={{ minWidth: 72 }}>
              <InputLabel id="page-size-label">Per page</InputLabel>
              <Select
                labelId="page-size-label"
                value={pageSize}
                label="Per page"
                onChange={(e) => onPageSizeChange(Number(e.target.value))}
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <MenuItem key={size} value={size}>
                    {size}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Stack direction="row" spacing={0} sx={{ alignItems: 'center' }}>
              <IconButton size="small" disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page">
                <ChevronLeftIcon fontSize="small" />
              </IconButton>
              <Typography variant="body2" sx={{ px: 0.5, color: tokens.color.textMuted, fontVariantNumeric: 'tabular-nums' }}>
                {page}/{totalPages}
              </Typography>
              <IconButton size="small" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} aria-label="Next page">
                <ChevronRightIcon fontSize="small" />
              </IconButton>
            </Stack>
            <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />
          </>
        )}

        <Button size="small" variant="outlined" startIcon={<FileDownloadIcon />} onClick={onExport}>
          Export
        </Button>
        <Button size="small" variant="text" color="inherit" startIcon={<RefreshIcon />} onClick={onRegenerate}>
          Reset data
        </Button>
      </Stack>
    </Box>
  )
}
