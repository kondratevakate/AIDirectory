import type { SectionConfig } from '../types'

export const fundingConfig: SectionConfig = {
  slug: 'funding',
  name: 'Funding',
  icon: 'coins.svg',
  navCount: 49,
  description:
    'Organizations offering financial support to AI safety projects and individuals.',
  heading:
    'These organizations offer <span class="color-light-teal">financial support</span> to organizations and individuals working on AI safety.',
  searchPlaceholder: 'Search funders by name or description',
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
      airtableName: 'Recipient type',
      key: 'recipientType',
      label: 'Recipient type',
      type: 'string',
    },
    {
      airtableName: 'Accepting applications',
      key: 'acceptingApplications',
      label: 'Accepting applications',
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
  cardFields: ['type', 'acceptingApplications'],
  filters: [
    {
      title: 'Recipient type',
      fieldKey: 'recipientType',
      options: [
        'Researchers',
        'Individuals',
        'Early-stage startups',
        'Existing companies',
        'Academics',
        'Entrepreneurs',
        'Non-profits',
        'Youth',
      ],
      matchMode: 'includes',
    },
    {
      title: 'Accepting applications',
      fieldKey: 'acceptingApplications',
      options: ['Yes', 'No'],
      matchMode: 'exact',
    },
    {
      title: 'Type',
      fieldKey: 'type',
      options: [
        'Fund',
        'Grant program',
        'Grant-based fellowship',
        'Incubator',
        'Platform',
        'Venture capitalist',
      ],
      matchMode: 'includes',
    },
  ],
  featured: [
    {
      id: 'coefficient-giving',
      name: 'Coefficient Giving',
      tagline: 'Largest funder in x-risk reduction',
      description:
        'Most funding is done via proactive research, but there are frequent requests for proposals in certain areas. Previously called Open Philanthropy.',
      logo: '/images/download-2-1.svg',
      url: 'https://coefficientgiving.org/apply-for-funding/',
      metadata: [
        { label: 'Type', value: 'Fund' },
        { label: 'Accepting applications', value: 'Yes' },
      ],
    },
    {
      id: 'sff',
      name: 'Survival and Flourishing Fund',
      tagline: 'Best for mid- to large-scale projects',
      description:
        "Provides financial support to organizations working to improve humanity's long-term prospects for survival and flourishing.",
      logo: '/images/download-2-1.svg',
      url: 'https://survivalandflourishing.fund/',
      metadata: [
        { label: 'Type', value: 'Fund' },
        { label: 'Accepting applications', value: 'Yes' },
      ],
    },
  ],
  relatedResources: [
    {
      title: 'An overview of the funding situation',
      description:
        'An analysis of the main funding sources in AI safety over time, last updated early 2025',
      url: 'https://www.lesswrong.com/posts/WGpFFJo2uFe5ssgEb/an-overview-of-the-ai-safety-funding-situation',
      isExternal: true,
    },
  ],
  contributeUrls: {
    suggestEntry:
      'https://airtable.com/appF8XfZUGXtfi40E/pagBI1UdaBbFplw20/form',
    suggestCorrection:
      'https://airtable.com/appF8XfZUGXtfi40E/pagndDvdya1DSqoxN/form',
    noun: 'funder',
  },
}
