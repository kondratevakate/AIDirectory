import type { SectionConfig } from '@/config/types'
import {
  fetchLastUpdated,
  formatRelativeDate,
  formatFullDate,
} from '@/lib/last-updated'

interface LastUpdatedServerProps {
  config: SectionConfig
  className?: string
  format?: 'full' | 'relative'
}

/**
 * Server component that fetches the last-updated date at render time.
 * Eliminates the client-side fetch waterfall of the old LastUpdated component.
 */
export default async function LastUpdatedServer({
  config,
  className = '',
  format = 'full',
}: LastUpdatedServerProps) {
  const dateStr = await fetchLastUpdated(config)

  if (!dateStr) {
    const fallback =
      format === 'relative'
        ? 'Updated recently'
        : 'Last updated: Date unavailable'
    return <div className={className}>{fallback}</div>
  }

  const text =
    format === 'relative'
      ? formatRelativeDate(dateStr)
      : formatFullDate(dateStr)

  return <div className={className}>{text}</div>
}
