import { useEffect } from 'react'
import { useAppSelector } from '@/store/hooks'
import { selectHasUnsavedChanges } from '../store/selectors'

export function useUnsavedChangesGuard() {
  const hasUnsavedChanges = useAppSelector(selectHasUnsavedChanges)

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges) return
      event.preventDefault()
      event.returnValue = ''
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnsavedChanges])

  return { hasUnsavedChanges }
}
