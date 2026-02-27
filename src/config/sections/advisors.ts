import type { SectionConfig } from '../types'

export const advisorsConfig: SectionConfig = {
  slug: 'advisors',
  name: 'Advisors',
  icon: 'person.svg',
  navCount: 20,
  description:
    'Free guidance calls from experienced advisors to help you contribute to AI safety.',
  heading:
    '<span class="color-light-teal">Connecting with human experts can be invaluable.</span> These advisors offer free guidance calls to help you most effectively contribute to AI safety.',
  searchPlaceholder: 'Search advisors by name or description',
  airtableTableId: 'TBD',
  fields: [
    {
      airtableName: 'Logo',
      key: 'logo',
      label: 'Logo',
      type: 'attachment',
    },
    {
      airtableName: 'Focus',
      key: 'focus',
      label: 'Focus',
      type: 'string',
    },
    {
      airtableName: 'Status',
      key: 'status',
      label: 'Status',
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
  cardFields: ['focus', 'status'],
  filters: [
    {
      title: 'Focus',
      fieldKey: 'focus',
      options: ['Career/contribution', 'Other'],
      matchMode: 'includes',
    },
    {
      title: 'Status',
      fieldKey: 'status',
      options: ['Active', 'Inactive'],
      matchMode: 'includes',
    },
  ],
  featured: [
    {
      id: '80k-hours',
      name: '80,000 Hours',
      tagline: 'Experienced EA career advisors',
      description:
        'Career advice by a well-connected and professional organization dedicated to helping people use their career for good. Does not accept all applications.',
      logo: '/images/download-2-1.svg',
      url: 'https://80000hours.org/speak-with-us/?int_campaign=aisafety.com',
      metadata: [
        { label: 'Focus', value: 'Career/contribution' },
        { label: 'Status', value: 'Active' },
      ],
    },
    {
      id: 'ai-safety-quest',
      name: 'AI Safety Quest',
      tagline: 'Impact-focused career advice',
      description:
        'Grassroots volunteer organization helping people contribute to reducing catastrophic risk from AI by directing them to the most relevant resources and communities.',
      logo: '/images/download-2-1.svg',
      url: 'https://aisafety.quest/#calls',
      metadata: [
        { label: 'Focus', value: 'Career/contribution' },
        { label: 'Status', value: 'Active' },
      ],
    },
  ],
  relatedResources: [
    {
      title: 'Career advice video',
      description: 'Video overview of career paths in AI safety',
      url: 'https://youtu.be/OpufM6yK4Go',
      isExternal: true,
    },
    {
      title: 'Events & training',
      description:
        'Upcoming fellowships, conferences, facilitated courses etc.',
      url: '/events-and-training',
      isExternal: false,
    },
  ],
  contributeUrls: {
    suggestEntry:
      'https://airtable.com/appF8XfZUGXtfi40E/pagBI1UdaBbFplw20/form',
    suggestCorrection:
      'https://airtable.com/appF8XfZUGXtfi40E/pagndDvdya1DSqoxN/form',
    noun: 'advisor',
  },
}
