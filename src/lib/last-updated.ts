import type { SectionConfig } from '@/config/types'

const AIRTABLE_TOKEN = process.env.AIRTABLE_TOKEN
const BASE_ID = process.env.AIRTABLE_BASE_ID

/**
 * Fetch the last updated date for a section directly from Airtable.
 * Server-side only — replaces the client-side LastUpdated fetch waterfall.
 */
export async function fetchLastUpdated(
  config: SectionConfig
): Promise<string | null> {
  if (!AIRTABLE_TOKEN || !BASE_ID) return null

  try {
    const url = new URL(
      `https://api.airtable.com/v0/${BASE_ID}/${config.airtableTableId}`
    )
    url.searchParams.set(
      'filterByFormula',
      config.publishFilter ?? '{Publish?} = TRUE()'
    )
    url.searchParams.set('sort[0][field]', 'Date Added')
    url.searchParams.set('sort[0][direction]', 'desc')
    url.searchParams.set('maxRecords', '1')
    url.searchParams.set('fields[]', 'Date Added')

    const response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
      next: { revalidate: 300 },
    })

    if (!response.ok) return null

    const data = await response.json()

    if (data.records?.length > 0) {
      const dateAdded = data.records[0].fields['Date Added']
      if (dateAdded) return dateAdded
    }

    return null
  } catch {
    return null
  }
}

/** Format a date string into a relative "Updated X days ago" display. */
export function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return 'Updated recently'

  const now = new Date()
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const nowOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diffDays = Math.floor(
    (nowOnly.getTime() - dateOnly.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (diffDays === 0) return 'Updated today'
  if (diffDays === 1) return 'Updated yesterday'
  if (diffDays < 7) return `Updated ${diffDays} days ago`
  if (diffDays < 14) return 'Updated 1 week ago'
  if (diffDays < 30) return `Updated ${Math.floor(diffDays / 7)} weeks ago`
  if (diffDays < 60) return 'Updated 1 month ago'
  return `Updated ${Math.floor(diffDays / 30)} months ago`
}

/** Format a date string into "Last updated: 5 January 2025" display. */
export function formatFullDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return 'Last updated: Date unavailable'

  const formatted = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
  return `Last updated: ${formatted}`
}
