import Image from 'next/image'
import type { DirectoryItem } from '@/types/directory'
import type { FieldConfig } from '@/config/types'

interface DirectoryCardProps {
  item: DirectoryItem
  /** Which metadata keys to display on the card, in order */
  cardFields: string[]
  /** Field configs to look up labels */
  fields: FieldConfig[]
}

/**
 * Universal directory card component.
 * Renders logo + title, description, and metadata label/value pairs.
 * Matches the original .card design from aisafety.com.
 */
export default function DirectoryCard({
  item,
  cardFields,
  fields,
}: DirectoryCardProps) {
  // Build a lookup from field key to its display label
  const labelMap: Record<string, string> = {}
  for (const f of fields) {
    labelMap[f.key] = f.label
  }

  // Get the subtitle (organization name) if present
  const organization = item.metadata.organization
  const subtitle = typeof organization === 'string' ? organization : null

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card"
    >
      {/* Header: Logo + Title */}
      <div className="flex items-center gap-16px padding-bottom-24px">
        <div className="featured-img">
          {item.logo && (
            <Image
              src={item.logo}
              alt=""
              className="card-image"
              width={64}
              height={64}
              unoptimized
            />
          )}
        </div>
        <div>
          {subtitle && (
            <p className="paragraph-xs-bold color-teal-400">{subtitle}</p>
          )}
          <h3>{item.name}</h3>
        </div>
      </div>

      {/* Description */}
      {item.description && (
        <p className="paragraph-small padding-bottom-24px">
          {item.description}
        </p>
      )}

      {/* Metadata fields */}
      {cardFields.map((key, i) => {
        const value = item.metadata[key]
        const displayValue = Array.isArray(value)
          ? value.join(', ')
          : value != null
            ? String(value)
            : ''
        if (!displayValue) return null
        const isLast = i === cardFields.length - 1

        return (
          <div key={key}>
            <p className="paragraph-xs-bold padding-bottom-4px color-teal-400">
              {labelMap[key] || key}
            </p>
            <p
              className={`paragraph-small${isLast ? '' : ' padding-bottom-16px'}`}
            >
              {displayValue}
            </p>
          </div>
        )
      })}
    </a>
  )
}
