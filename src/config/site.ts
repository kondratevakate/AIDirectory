import type { SiteConfig, SectionConfig, NavItem } from './types'
import {
  jobsConfig,
  communitiesConfig,
  fundingConfig,
  advisorsConfig,
  projectsConfig,
  selfStudyConfig,
  mediaChannelsConfig,
} from './sections'

export const siteConfig: SiteConfig = {
  name: 'AISafety.com',
  url: 'https://aisafety.com',
  description:
    'The hub for AI existential safety, providing resources to help you learn about and help mitigate the risks from advanced AI.',
  logo: '/images/logo.svg',
  favicon: '/images/favicon.png',
  ogImage: '/images/link-preview.png',
  lang: 'en',
  sections: [
    communitiesConfig,
    selfStudyConfig,
    jobsConfig,
    fundingConfig,
    mediaChannelsConfig,
    advisorsConfig,
    projectsConfig,
  ],
  extraNavItems: [
    {
      href: '/events-and-training',
      label: 'Events & training',
      icon: 'calendar.svg',
      count: 48,
    },
    { href: '/map', label: 'Field map', icon: 'map.svg', count: 323 },
    {
      href: '/donation-guide',
      label: 'Donation guide',
      icon: 'heart.svg',
    },
  ],
  footer: {
    groups: [
      {
        title: 'Directory',
        links: [
          { label: 'Events & training', href: '/events-and-training' },
          { label: 'Field map', href: '/map' },
          { label: 'Communities', href: '/communities' },
          { label: 'Self-study', href: '/self-study' },
          { label: 'Jobs', href: '/jobs' },
          { label: 'Funding', href: '/funding' },
          { label: 'Media channels', href: '/media-channels' },
          { label: 'Advisors', href: '/advisors' },
          { label: 'Volunteer projects', href: '/projects' },
          { label: 'Donation guide', href: '/donation-guide' },
        ],
      },
    ],
    attribution: 'Maintained by AI safety community-builders',
  },
}

/** Look up a section config by slug. Throws if not found. */
export function getSectionConfig(slug: string): SectionConfig {
  const section = siteConfig.sections.find(s => s.slug === slug)
  if (!section) {
    throw new Error(`Unknown section: ${slug}`)
  }
  return section
}

/** Get all navigation items (extra nav items first, then sections, matching original order). */
export function getNavItems(): NavItem[] {
  const extra = siteConfig.extraNavItems ?? []
  const sectionItems: NavItem[] = siteConfig.sections.map(s => ({
    href: `/${s.slug}`,
    label: s.name,
    icon: s.icon,
    count: s.navCount,
  }))

  // Original order: Events & training, Field map, Communities, Self-study, Jobs, Funding, Media channels, Advisors, Volunteer projects, Donation guide
  const eventsAndMap = extra.filter(
    e => e.href === '/events-and-training' || e.href === '/map'
  )
  const donationGuide = extra.filter(e => e.href === '/donation-guide')
  const otherExtra = extra.filter(
    e =>
      e.href !== '/events-and-training' &&
      e.href !== '/map' &&
      e.href !== '/donation-guide'
  )

  return [...eventsAndMap, ...sectionItems, ...otherExtra, ...donationGuide]
}
