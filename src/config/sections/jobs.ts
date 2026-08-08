import type { SectionConfig } from '../types'

export const jobsConfig: SectionConfig = {
  slug: 'jobs',
  name: 'Jobs',
  icon: 'briefcase.svg',
  navCount: 327,
  description:
    'Open positions in AI safety research, policy, operations, and more.',
  heading:
    'Pursuing a career in AI safety can be <span class="color-light-teal">one of the most impactful ways</span> to contribute. Many roles don\'t require technical skills.',
  searchPlaceholder: 'Search jobs by title, organization, or location',
  airtableTableId: 'TBD',
  fields: [
    {
      airtableName: 'Organization',
      key: 'organization',
      label: 'Organization',
      type: 'string',
      isSearchable: true,
    },
    {
      airtableName: 'Logo',
      key: 'logo',
      label: 'Logo',
      type: 'attachment',
    },
    {
      airtableName: 'Skill set',
      key: 'skillSet',
      label: 'Skill set',
      type: 'string',
    },
    {
      airtableName: 'Location',
      key: 'location',
      label: 'Location',
      type: 'string',
      isSearchable: true,
    },
    {
      airtableName: 'Minimum experience',
      key: 'minimumExperience',
      label: 'Minimum experience',
      type: 'string',
    },
    {
      airtableName: 'Role type',
      key: 'roleType',
      label: 'Role type',
      type: 'string',
    },
    {
      airtableName: 'Work location',
      key: 'workLocation',
      label: 'Work location',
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
  cardFields: ['skillSet', 'location', 'minimumExperience', 'roleType'],
  filters: [
    {
      title: 'Skill set',
      fieldKey: 'skillSet',
      options: [
        'Data',
        'Information security',
        'Legal',
        'Management',
        'Operations',
        'Other',
        'Outreach',
        'Policy',
        'Research',
        'Software engineering',
        'Strategy',
      ],
      matchMode: 'includes',
    },
    {
      title: 'Minimum experience',
      fieldKey: 'minimumExperience',
      options: [
        'Entry level',
        'Junior (1–4 years experience)',
        'Mid (5–9 years experience)',
        'Senior (10+ years experience)',
      ],
      matchMode: 'includes',
    },
    {
      title: 'Role type',
      fieldKey: 'roleType',
      options: [
        'Full-time',
        'Part-time',
        'Internship',
        'Fellowship',
        'Volunteering',
        'Funding',
      ],
      matchMode: 'includes',
    },
    {
      title: 'Work location',
      fieldKey: 'workLocation',
      options: ['Remote', 'On-site'],
      matchMode: 'includes',
    },
  ],
  contributeUrls: {
    suggestEntry:
      'https://airtable.com/appF8XfZUGXtfi40E/pagBI1UdaBbFplw20/form',
    suggestCorrection:
      'https://airtable.com/appF8XfZUGXtfi40E/pagndDvdya1DSqoxN/form',
    noun: 'job',
  },
}
