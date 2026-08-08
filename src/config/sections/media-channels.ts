import type { SectionConfig } from '../types'

export const mediaChannelsConfig: SectionConfig = {
  slug: 'media-channels',
  name: 'Media channels',
  icon: 'megaphone.svg',
  navCount: 75,
  description:
    'Podcasts, newsletters, blogs, and other sources to stay up to date in AI safety.',
  heading:
    '<span class="color-light-teal">The AI safety space is changing rapidly.</span> These information sources can help you learn more and stay up to date.',
  searchPlaceholder: 'Search sources by name or description',
  airtableTableId: 'TBD',
  fields: [
    {
      airtableName: 'Logo',
      key: 'logo',
      label: 'Logo',
      type: 'attachment',
    },
    {
      airtableName: 'Type',
      key: 'type',
      label: 'Type',
      type: 'string',
    },
    {
      airtableName: 'URL',
      key: 'url',
      label: 'URL',
      type: 'string',
    },
    {
      airtableName: 'Last Modified',
      key: 'lastModified',
      label: 'Last Modified',
      type: 'string',
    },
  ],
  cardFields: ['type'],
  filters: [
    {
      title: 'Type',
      fieldKey: 'type',
      options: [
        'Article',
        'Blog',
        'Book',
        'Forum',
        'Newsletter',
        'Podcast',
        'Twitter/X list',
        'YouTube channel',
      ],
      matchMode: 'includes',
    },
  ],
  featured: [
    {
      id: 'transformer',
      name: 'Transformer',
      tagline: 'Top newsletter recommendation',
      description:
        "Aims to help decision-makers understand what's happening in AI and why it matters, through news roundups, explainers, features, and opinion pieces.",
      logo: '/images/download-2-1.svg',
      url: 'https://www.transformernews.ai/',
      metadata: [{ label: 'Type', value: 'Newsletter' }],
    },
    {
      id: 'ai-safety-playlist',
      name: 'AI Safety Playlist',
      tagline: 'Top recommended videos',
      description:
        "A carefully curated and regularly updated YouTube playlist to help people gain an understanding of what's going on with AI.",
      logo: '/images/download-2-1.svg',
      url: 'https://www.youtube.com/playlist?list=PLWQikawCP4UFM_ziLf9X2rcOLCSbqisRE',
      metadata: [{ label: 'Type', value: 'YouTube' }],
    },
  ],
  relatedResources: [
    {
      title: 'AI Safety Feed',
      description: 'Web app curating content from various sources',
      url: 'https://aisafetyfeed.com/',
      isExternal: true,
    },
    {
      title: 'AISafety.info',
      description:
        'A comprehensive FAQ on various AI safety topics, written and curated by our team and affiliates',
      url: 'https://aisafety.info',
      isExternal: true,
    },
  ],
  contributeUrls: {
    suggestEntry:
      'https://airtable.com/appF8XfZUGXtfi40E/pagBI1UdaBbFplw20/form',
    suggestCorrection:
      'https://airtable.com/appF8XfZUGXtfi40E/pagndDvdya1DSqoxN/form',
    noun: 'media source',
  },
}
