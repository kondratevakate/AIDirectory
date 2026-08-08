import type { SectionConfig } from '../types'

export const selfStudyConfig: SectionConfig = {
  slug: 'self-study',
  name: 'Self-study',
  icon: 'book.svg',
  navCount: 25,
  description:
    'Curricula and reading lists to deepen your AI safety expertise through independent learning.',
  heading:
    'These curricula and reading lists enable you to <span class="color-light-teal">dive deeper into AI safety </span>through independent learning.',
  searchPlaceholder: 'Search courses by name, description, or creator',
  airtableTableId: 'TBD',
  fields: [
    {
      airtableName: 'Image',
      key: 'image',
      label: 'Image',
      type: 'attachment',
    },
    {
      airtableName: 'Category',
      key: 'category',
      label: 'Category',
      type: 'string',
    },
    {
      airtableName: 'Course type',
      key: 'courseType',
      label: 'Type',
      type: 'string',
    },
    {
      airtableName: 'Organizer',
      key: 'organizer',
      label: 'Created by',
      type: 'string',
      isSearchable: true,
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
  cardFields: ['category', 'organizer'],
  filters: [
    {
      title: 'Category',
      fieldKey: 'category',
      options: [
        'Introductory',
        'Technical Alignment',
        'Governance',
        'Strategy',
      ],
      matchMode: 'includes',
    },
    {
      title: 'Type',
      fieldKey: 'courseType',
      options: ['Curriculum', 'Reading list'],
      matchMode: 'includes',
    },
  ],
  featured: [
    {
      id: 'alignment-forum',
      name: 'AI Alignment Forum: Curated Sequences',
      tagline: 'Fundamental reading',
      description:
        'List of sequences curated by the AI Alignment Forum team, featuring work from Richard Ngo, Paul Christiano, etc.',
      logo: '/images/download-2-1.svg',
      url: 'https://www.alignmentforum.org/library',
      metadata: [
        { label: 'Category', value: 'Technical Alignment' },
        { label: 'Created by', value: 'Various' },
      ],
    },
    {
      id: 'bluedot',
      name: 'BlueDot Impact: Technical & Governance',
      tagline: 'Standard introductory courses',
      description:
        'Covers key concepts and research perspectives in AI safety, split into two main streams: Technical AI Safety and AI Governance.',
      logo: '/images/download-2-1.svg',
      url: 'https://bluedot.org/courses',
      metadata: [
        { label: 'Category', value: 'Technical Alignment, Governance' },
        { label: 'Created by', value: 'BlueDot Impact' },
      ],
    },
  ],
  relatedResources: [
    {
      title: 'Events & training',
      description:
        'Upcoming fellowships, conferences, facilitated courses etc.',
      url: '/events-and-training',
      isExternal: false,
    },
    {
      title: 'AI Digest',
      description: 'Interactive explainers of AI capabilities and trends',
      url: 'https://theaidigest.org/',
      isExternal: true,
    },
  ],
  contributeUrls: {
    suggestEntry:
      'https://airtable.com/appF8XfZUGXtfi40E/pag6L4BzdkxocBzqr/form',
    suggestCorrection:
      'https://airtable.com/appF8XfZUGXtfi40E/pagndDvdya1DSqoxN/form',
    noun: 'course',
  },
}
