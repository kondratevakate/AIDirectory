// Configuration type definitions for the AI Directory template

export interface SiteConfig {
  /** Display name of the directory (e.g. "AI Safety Directory") */
  name: string
  /** Base URL of the site */
  url: string
  /** SEO description */
  description: string
  /** Path to the site logo (SVG recommended) */
  logo: string
  /** Path to the favicon */
  favicon: string
  /** Path to the Open Graph preview image */
  ogImage: string
  /** Language code (e.g. "en", "ru") */
  lang: string
  /** Directory sections (each becomes a page + nav item) */
  sections: SectionConfig[]
  /** Navigation items for non-section pages (e.g. donation guide, map) */
  extraNavItems?: NavItem[]
  /** Footer configuration */
  footer: FooterConfig
}

export interface NavItem {
  href: string
  label: string
  icon: string
  count?: number
}

export interface SectionConfig {
  /** URL slug (e.g. "jobs", "communities") */
  slug: string
  /** Display name (e.g. "Jobs") */
  name: string
  /** Navigation icon filename (e.g. "briefcase.svg") */
  icon: string
  /** Approximate item count shown in nav */
  navCount?: number
  /** Page meta description */
  description: string
  /** Page heading (supports HTML for <span> highlights) */
  heading: string
  /** Search input placeholder text */
  searchPlaceholder: string
  /** Airtable table ID */
  airtableTableId: string
  /** Airtable view ID (optional, for filtered views) */
  airtableViewId?: string
  /** Airtable filter formula (default: "{Publish?} = TRUE()") */
  publishFilter?: string
  /** Airtable sort field (default: "Sort") */
  sortField?: string
  /** Field mapping: Airtable field name for the item's Name */
  nameField?: string
  /** Field definitions for this section */
  fields: FieldConfig[]
  /** Which field keys to show on cards (in order) */
  cardFields: string[]
  /** Filter sidebar configuration */
  filters: FilterConfig[]
  /** Optional featured cards shown above the listing */
  featured?: FeaturedItemConfig[]
  /** Optional related resource links shown in sidebar */
  relatedResources?: RelatedResource[]
  /** Contribute/suggest buttons configuration */
  contributeUrls?: {
    suggestEntry: string
    suggestCorrection: string
    noun: string
  }
}

export interface FieldConfig {
  /** Airtable column name (e.g. "Skill set", "Platform wrangled") */
  airtableName: string
  /** Camel-case key used in DirectoryItem.metadata (e.g. "skillSet") */
  key: string
  /** Human-readable label shown on cards (e.g. "Skill set") */
  label: string
  /** Data type for extraction from Airtable */
  type: 'string' | 'string[]' | 'number' | 'boolean' | 'attachment'
  /** Include in text search? */
  isSearchable?: boolean
}

export interface FilterConfig {
  /** Filter group title (e.g. "Skill set") */
  title: string
  /** Which metadata field key to filter on */
  fieldKey: string
  /** Predefined filter option values */
  options: string[]
  /** How to match: 'includes' for comma-separated strings, 'exact' for exact match, 'array-includes' for string arrays */
  matchMode: 'includes' | 'exact' | 'array-includes'
}

export interface FeaturedItemConfig {
  id: string
  name: string
  tagline: string
  description: string
  logo: string
  url: string
  metadata: { label: string; value: string }[]
}

export interface RelatedResource {
  title: string
  description: string
  url: string
  isExternal?: boolean
}

export interface FooterConfig {
  /** Footer navigation link groups */
  groups: {
    title: string
    links: { label: string; href: string; isExternal?: boolean }[]
  }[]
  /** Copyright or attribution text */
  attribution?: string
}
