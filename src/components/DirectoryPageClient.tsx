'use client'

import { useState, useMemo } from 'react'
import type { DirectoryItem } from '@/types/directory'
import type { SectionConfig, FilterConfig } from '@/config/types'
import DirectoryCard from './DirectoryCard'
import FilterGroup from './FilterGroup'
import ContributeButtons from './ContributeButtons'

interface DirectoryPageClientProps {
  items: DirectoryItem[]
  config: SectionConfig
}

/**
 * Generic directory page client component.
 * Handles search, filtering, and card grid rendering for any section.
 * Replaces all per-section client implementations.
 */
export default function DirectoryPageClient({
  items,
  config,
}: DirectoryPageClientProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterState, setFilterState] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(config.filters.map(f => [f.fieldKey, []]))
  )

  // Determine which metadata keys are searchable
  const searchableKeys = useMemo(
    () => config.fields.filter(f => f.isSearchable).map(f => f.key),
    [config.fields]
  )

  // Filter items
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Text search
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesName = item.name.toLowerCase().includes(query)
        const matchesDescription = item.description
          .toLowerCase()
          .includes(query)
        const matchesMeta = searchableKeys.some(key => {
          const val = item.metadata[key]
          if (typeof val === 'string') return val.toLowerCase().includes(query)
          if (Array.isArray(val))
            return val.some(v => v.toLowerCase().includes(query))
          return false
        })
        // Also search organization if present
        const org = item.metadata.organization
        const matchesOrg =
          typeof org === 'string' && org.toLowerCase().includes(query)
        if (!matchesName && !matchesDescription && !matchesMeta && !matchesOrg)
          return false
      }

      // Apply each filter
      for (const filterConfig of config.filters) {
        const selected = filterState[filterConfig.fieldKey]
        if (!selected || selected.length === 0) continue

        const value = item.metadata[filterConfig.fieldKey]
        let hasMatch = false

        switch (filterConfig.matchMode) {
          case 'exact':
            hasMatch = selected.some(
              s =>
                typeof value === 'string' &&
                value.toLowerCase() === s.toLowerCase()
            )
            break
          case 'array-includes':
            if (Array.isArray(value)) {
              hasMatch = selected.some(s => value.includes(s))
            }
            break
          case 'includes':
          default:
            if (typeof value === 'string') {
              const parts = value
                .toLowerCase()
                .split(',')
                .map(p => p.trim())
              hasMatch = selected.some(s =>
                parts.some(p => p.includes(s.toLowerCase()))
              )
            }
            break
        }

        if (!hasMatch) return false
      }

      return true
    })
  }, [items, searchQuery, filterState, config.filters, searchableKeys])

  // Calculate filter counts
  const filterCounts = useMemo(() => {
    const counts: Record<string, Record<string, number>> = {}
    for (const filterConfig of config.filters) {
      counts[filterConfig.fieldKey] = {}
      for (const option of filterConfig.options) {
        counts[filterConfig.fieldKey][option] = 0
      }
    }

    for (const item of filteredItems) {
      for (const filterConfig of config.filters) {
        const value = item.metadata[filterConfig.fieldKey]
        for (const option of filterConfig.options) {
          let matches = false
          switch (filterConfig.matchMode) {
            case 'exact':
              matches =
                typeof value === 'string' &&
                value.toLowerCase() === option.toLowerCase()
              break
            case 'array-includes':
              matches = Array.isArray(value) && value.includes(option)
              break
            case 'includes':
            default:
              if (typeof value === 'string') {
                const parts = value
                  .toLowerCase()
                  .split(',')
                  .map(p => p.trim())
                matches = parts.some(p => p.includes(option.toLowerCase()))
              }
              break
          }
          if (matches) {
            counts[filterConfig.fieldKey][option]++
          }
        }
      }
    }

    return counts
  }, [filteredItems, config.filters])

  const toggleFilter = (filterKey: string, value: string) => {
    setFilterState(prev => {
      const current = prev[filterKey] || []
      const next = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value]
      return { ...prev, [filterKey]: next }
    })
  }

  return (
    <div className="database-outer-grid">
      <div>
        {/* Search Bar */}
        <div className="padding-bottom-40px">
          <input
            type="text"
            className="text-field"
            placeholder={config.searchPlaceholder}
            maxLength={256}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Card Grid */}
        <div className="collection-list padding-bottom-40px">
          {filteredItems.length === 0 ? (
            <p className="paragraph-small color-teal-300">No items found.</p>
          ) : (
            filteredItems.map(item => (
              <DirectoryCard
                key={item.id}
                item={item}
                cardFields={config.cardFields}
                fields={config.fields}
              />
            ))
          )}
        </div>
      </div>

      {/* Filters Sidebar */}
      <div className="hide-mobile">
        {config.filters.map((filterConfig: FilterConfig) => (
          <FilterGroup
            key={filterConfig.fieldKey}
            title={filterConfig.title}
            options={filterConfig.options}
            selected={filterState[filterConfig.fieldKey] || []}
            counts={filterCounts[filterConfig.fieldKey] || {}}
            onToggle={v => toggleFilter(filterConfig.fieldKey, v)}
          />
        ))}
        {config.contributeUrls && (
          <ContributeButtons
            suggestEntryUrl={config.contributeUrls.suggestEntry}
            suggestCorrectionUrl={config.contributeUrls.suggestCorrection}
            noun={config.contributeUrls.noun}
          />
        )}
      </div>
    </div>
  )
}
