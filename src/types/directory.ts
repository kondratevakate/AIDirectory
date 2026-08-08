// Generic directory item type — replaces per-section interfaces (Job, Community, etc.)

export interface DirectoryItem {
  /** Airtable record ID */
  id: string
  /** Item name/title */
  name: string
  /** Item description */
  description: string
  /** Logo/image URL (from Airtable attachment) */
  logo: string | null
  /** Primary link URL */
  url: string
  /** All other fields as key-value pairs */
  metadata: Record<string, string | string[] | number | boolean | null>
}
