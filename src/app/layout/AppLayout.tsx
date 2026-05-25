import { Box, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { tokens } from '../theme/tokens'

const pagePadding = { xs: 1.5, sm: 2, md: 3 }

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        maxWidth: '100vw',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        overflow: 'hidden',
      }}
    >
      <a href="#main-content" className="skip-link">
        Skip to table
      </a>

      <Box
        component="header"
        sx={{
          flexShrink: 0,
          width: '100%',
          borderBottom: `1px solid ${tokens.color.border}`,
          bgcolor: tokens.color.surface,
          px: pagePadding,
          py: 2,
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontSize: '0.9375rem',
            fontWeight: 600,
            color: tokens.color.text,
          }}
        >
          Employees
        </Typography>
        <Typography variant="caption" sx={{ color: tokens.color.textMuted }}>
          Inline editing · sort · filter · 10k rows
        </Typography>
      </Box>

      <Box
        component="main"
        id="main-content"
        sx={{
          flex: 1,
          width: '100%',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          px: pagePadding,
          pt: 2,
          pb: 2,
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
