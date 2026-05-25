import { Box, Typography } from '@mui/material'
import { tokens } from '@/app/theme/tokens'

type AvatarInitialsProps = {
  name: string
  size?: number
}

export function AvatarInitials({ name, size = 28 }: AvatarInitialsProps) {
  const parts = name.trim().split(/\s+/)
  const initials = (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')

  return (
    <Box
      aria-hidden
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        bgcolor: tokens.color.bg,
        color: tokens.color.textMuted,
        border: `1px solid ${tokens.color.border}`,
      }}
    >
      <Typography
        component="span"
        sx={{ fontSize: size * 0.34, fontWeight: 600, lineHeight: 1, textTransform: 'uppercase' }}
      >
        {initials}
      </Typography>
    </Box>
  )
}
