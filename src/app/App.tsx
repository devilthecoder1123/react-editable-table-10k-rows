import { DataTablePage } from '@/features/data-table/components/DataTablePage/DataTablePage'
import { AppProviders } from './providers/AppProviders'

export default function App() {
  return (
    <AppProviders>
      <DataTablePage />
    </AppProviders>
  )
}
