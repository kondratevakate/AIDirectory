import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, getSectionConfig } from '@/config/site'
import { fetchAirtableRecords } from '@/lib/airtable'
import LastUpdatedServer from '@/components/LastUpdatedServer'
import FeaturedCard from '@/components/FeaturedCard'
import DirectoryPageClient from '@/components/DirectoryPageClient'

/** ISR: revalidate every 5 minutes */
export const revalidate = 300

interface PageProps {
  params: Promise<{ section: string }>
}

export async function generateStaticParams() {
  return siteConfig.sections.map(s => ({ section: s.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { section } = await params
  try {
    const config = getSectionConfig(section)
    return {
      title: `${config.name} – ${siteConfig.name}`,
      description: config.description,
    }
  } catch {
    return { title: siteConfig.name }
  }
}

export default async function SectionPage({ params }: PageProps) {
  const { section } = await params

  let config
  try {
    config = getSectionConfig(section)
  } catch {
    notFound()
  }

  const items = await fetchAirtableRecords(config)

  return (
    <div className="container-default">
      <h1 className="padding-top-56px padding-bottom-8px">{config.name}</h1>

      <LastUpdatedServer
        config={config}
        className="paragraph-small color-teal-300 margin-bottom-40px"
      />

      <h2
        className="width-7-col margin-bottom-56px"
        dangerouslySetInnerHTML={{ __html: config.heading }}
      />

      {/* Featured Cards + Related Resources */}
      {(config.featured || config.relatedResources) && (
        <div className="flex flex-col-mobile gap-56px padding-bottom-80px">
          {config.featured && config.featured.length > 0 && (
            <div className="flex flex-col-mobile gap-40px">
              {config.featured.map(item => (
                <FeaturedCard
                  key={item.id}
                  href={item.url}
                  tagline={item.tagline}
                  name={item.name}
                  description={item.description}
                  logo={item.logo}
                  metadata={item.metadata}
                />
              ))}
            </div>
          )}

          {config.relatedResources && config.relatedResources.length > 0 && (
            <aside className="hide-mobile">
              <p className="paragraph-small-bold padding-bottom-32px">
                Related resources
              </p>
              {config.relatedResources.map((resource, i) => {
                const LinkComponent = resource.isExternal ? 'a' : Link
                const linkProps = resource.isExternal
                  ? {
                      href: resource.url,
                      target: '_blank' as const,
                      rel: 'noopener noreferrer',
                    }
                  : { href: resource.url }

                return (
                  <LinkComponent
                    key={resource.url}
                    {...linkProps}
                    className={`block${i < config.relatedResources!.length - 1 ? ' padding-bottom-40px' : ''}`}
                  >
                    <h3 className="padding-bottom-16px">
                      {resource.title}{' '}
                      <span className="color-teal-400">&rarr;</span>
                    </h3>
                    <p className="paragraph-small color-teal-300">
                      {resource.description}
                    </p>
                  </LinkComponent>
                )
              })}
            </aside>
          )}
        </div>
      )}

      {/* Main Content: Search + Cards + Filters */}
      <DirectoryPageClient items={items} config={config} />
    </div>
  )
}
