import type { SectionConfig } from '../types'

export const projectsConfig: SectionConfig = {
  slug: 'projects',
  name: 'Volunteer projects',
  icon: 'clipboard.svg',
  navCount: 33,
  description:
    'Volunteer projects focused on supporting and improving the AI safety field.',
  heading:
    'Initiatives <span class="color-light-teal">seeking your volunteer help</span>. These projects are focused on supporting and improving the AI safety field.',
  searchPlaceholder: 'Search projects by name or description',
  airtableTableId: 'TBD',
  fields: [
    {
      airtableName: 'Logo',
      key: 'logo',
      label: 'Logo',
      type: 'attachment',
    },
    {
      airtableName: 'Contact',
      key: 'contact',
      label: 'Contact',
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
  cardFields: ['contact', 'status'],
  filters: [
    {
      title: 'Status',
      fieldKey: 'status',
      options: ['Active', 'Paused', 'Seeking owner'],
      matchMode: 'includes',
    },
  ],
  featured: [
    {
      id: 'alignment-research-dataset',
      name: 'Alignment Research Dataset',
      tagline: 'Seeking maintainer',
      description:
        'Regularly scrapes all major sources of alignment data for use by the AI Safety Chatbot and other projects. Currently needs someone to maintain it. Search "alignment research dataset" on Hugging Face for details.',
      logo: '/images/download-2-1.svg',
      url: 'https://huggingface.co/datasets/StampyAI/alignment-research-dataset',
      metadata: [
        { label: 'Contact', value: 'Olivier Coutu' },
        { label: 'Status', value: 'Active' },
      ],
    },
    {
      id: 'ai-safety-feed',
      name: 'AI Safety Feed',
      tagline: 'Content curation platform',
      description:
        "A curated stream for AI safety content, gathering posts and research from key sources. AI helps summarize, tag, and rate content for novelty, letting users quickly find what's important and relevant to them.",
      logo: '/images/download-2-1.svg',
      url: 'https://aisafetyfeed.com/',
      metadata: [
        { label: 'Contact', value: 'Matt Brooks' },
        { label: 'Status', value: 'Active' },
      ],
    },
  ],
  relatedResources: [
    {
      title: 'AED Discord',
      description: 'A hub connecting AI safety volunteers and projects',
      url: 'https://discord.com/invite/BfwQq2FTqE',
      isExternal: true,
    },
  ],
  contributeUrls: {
    suggestEntry:
      'https://airtable.com/appF8XfZUGXtfi40E/pagudvyKXZISztcOI/form',
    suggestCorrection:
      'https://airtable.com/appF8XfZUGXtfi40E/pagndDvdya1DSqoxN/form',
    noun: 'project',
  },
}
