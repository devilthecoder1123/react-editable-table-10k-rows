import { Provider } from 'react-redux'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { store } from '@/store'
import { appTheme } from '../theme/theme'

type AppProvidersProps = {
  children: React.ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </Provider>
  )
}
