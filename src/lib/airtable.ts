import type { SectionConfig } from '@/config/types'
import type { DirectoryItem } from '@/types/directory'

const AIRTABLE_TOKEN = process.env.AIRTABLE_TOKEN
const BASE_ID = process.env.AIRTABLE_BASE_ID

interface AirtableAttachment {
  url: string
  thumbnails?: { large?: { url: string } }
}

interface AirtableRecord {
  id: string
  fields: Record<string, unknown>
}

interface AirtableResponse {
  records: AirtableRecord[]
  offset?: string
}

/**
 * Generic Airtable fetcher — replaces all per-section API route logic.
 * Reads records from the table defined in the section config and maps them
 * to DirectoryItem[] using the field definitions.
 */
export async function fetchAirtableRecords(
  config: SectionConfig
): Promise<DirectoryItem[]> {
  if (!AIRTABLE_TOKEN || !BASE_ID) {
    console.error('Airtable credentials not configured')
    return []
  }

  const allRecords: DirectoryItem[] = []
  let offset: string | null = null

  try {
    do {
      const url = new URL(
        `https://api.airtable.com/v0/${BASE_ID}/${config.airtableTableId}`
      )
      url.searchParams.set(
        'filterByFormula',
        config.publishFilter ?? '{Publish?} = TRUE()'
      )
      url.searchParams.set('sort[0][field]', config.sortField ?? 'Sort')
      url.searchParams.set('sort[0][direction]', 'asc')
      if (config.airtableViewId) {
        url.searchParams.set('view', config.airtableViewId)
      }
      if (offset) {
        url.searchParams.set('offset', offset)
      }

      const response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
        next: { revalidate: 300 },
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error(
          `Airtable API error for ${config.slug}: ${response.status} ${response.statusText}`,
          errorText
        )
        return []
      }

      const data: AirtableResponse = await response.json()

      for (const record of data.records) {
        const fields = record.fields
        const nameField = config.nameField ?? 'Name'
        const name = fields[nameField] as string | undefined
        if (!name) continue

        // Extract logo from attachment field
        let logo: string | null = null
        const logoField =
          config.fields.find(f => f.type === 'attachment')?.airtableName ??
          'Logo'
        const logoAttachments = fields[logoField] as
          | AirtableAttachment[]
          | undefined
        if (logoAttachments && logoAttachments.length > 0) {
          logo = logoAttachments[0].url
        }

        // Find the URL field
        const urlFieldConfig = config.fields.find(
          f => f.key === 'url' || f.airtableName === 'URL'
        )
        const urlFieldName =
          urlFieldConfig?.airtableName ??
          (fields['URL'] !== undefined
            ? 'URL'
            : fields['Join link'] !== undefined
              ? 'Join link'
              : 'URL')
        const itemUrl = (fields[urlFieldName] as string) || '#'

        // Build metadata from field configs
        const metadata: DirectoryItem['metadata'] = {}
        for (const fieldConfig of config.fields) {
          if (fieldConfig.type === 'attachment') continue // already handled
          const raw = fields[fieldConfig.airtableName]
          if (raw === undefined || raw === null) {
            metadata[fieldConfig.key] =
              fieldConfig.type === 'string[]' ? [] : ''
            continue
          }
          switch (fieldConfig.type) {
            case 'string':
              metadata[fieldConfig.key] = String(raw)
              break
            case 'string[]':
              metadata[fieldConfig.key] = Array.isArray(raw)
                ? (raw as string[])
                : [String(raw)]
              break
            case 'number':
              metadata[fieldConfig.key] = Number(raw)
              break
            case 'boolean':
              metadata[fieldConfig.key] = Boolean(raw)
              break
          }
        }

        allRecords.push({
          id: record.id,
          name,
          description: (fields.Description as string) || '',
          logo,
          url: itemUrl,
          metadata,
        })
      }

      offset = data.offset || null
    } while (offset)

    return allRecords
  } catch (error) {
    console.error(`Error fetching ${config.slug}:`, error)
    return []
  }
}
