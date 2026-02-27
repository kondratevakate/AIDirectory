import type { SectionConfig } from '../types'

export const communitiesConfig: SectionConfig = {
  slug: 'communities',
  name: 'Communities',
  icon: 'globe.svg',
  navCount: 196,
  description:
    'Groups dedicated to discussing and contributing to AI safety, both online and in-person.',
  heading:
    'There are many groups dedicated to discussing and contributing to AI safety, both <span class="color-light-teal">online and in-person.</span> We recommend joining a few.',
  searchPlaceholder: 'Search communities by title, description, or location',
  airtableTableId: 'tbluI5Dll697WiSm8',
  fields: [
    {
      airtableName: 'Logo',
      key: 'logo',
      label: 'Logo',
      type: 'attachment',
    },
    {
      airtableName: 'Platform',
      key: 'platform',
      label: 'Platform',
      type: 'string[]',
    },
    {
      airtableName: 'Platform wrangled',
      key: 'platformText',
      label: 'Platform',
      type: 'string',
    },
    {
      airtableName: 'Type',
      key: 'type',
      label: 'Type',
      type: 'string[]',
    },
    {
      airtableName: 'Activity level',
      key: 'activityLevel',
      label: 'Activity level',
      type: 'string',
    },
    {
      airtableName: 'Focus',
      key: 'focus',
      label: 'Focus',
      type: 'string',
    },
    {
      airtableName: 'Join link',
      key: 'url',
      label: 'Join link',
      type: 'string',
    },
    {
      airtableName: 'Website',
      key: 'website',
      label: 'Website',
      type: 'string',
    },
    {
      airtableName: 'Location (if in-person)',
      key: 'location',
      label: 'Location',
      type: 'string',
      isSearchable: true,
    },
    {
      airtableName: 'Size',
      key: 'size',
      label: 'Size',
      type: 'string',
    },
    {
      airtableName: 'Latitude',
      key: 'latitude',
      label: 'Latitude',
      type: 'number',
    },
    {
      airtableName: 'Longitude',
      key: 'longitude',
      label: 'Longitude',
      type: 'number',
    },
  ],
  cardFields: ['platformText', 'activityLevel', 'focus'],
  filters: [
    {
      title: 'Type',
      fieldKey: 'type',
      options: ['Online', 'In person'],
      matchMode: 'array-includes',
    },
    {
      title: 'Platform',
      fieldKey: 'platform',
      options: [
        'Discord',
        'Facebook',
        'Forum',
        'Gather',
        'Local',
        'Reddit',
        'Slack',
        'Telegram',
        'WhatsApp',
      ],
      matchMode: 'array-includes',
    },
    {
      title: 'Activity level',
      fieldKey: 'activityLevel',
      options: ['Very active', 'Active', 'Semi-active'],
      matchMode: 'exact',
    },
    {
      title: 'Focus',
      fieldKey: 'focus',
      options: ['Main focus is AI safety', 'Partial focus on AI safety'],
      matchMode: 'exact',
    },
  ],
  featured: [
    {
      id: 'ai-alignment-slack',
      name: 'AI Alignment Slack',
      tagline: 'Largest real-time online community',
      description:
        'Community of thousands involved in making AI safe. Includes channels dedicated to making introductions, finding study buddies, asking questions, and discovering opportunities.',
      logo: '/images/ai-alignment-slack.png',
      url: 'https://join.slack.com/t/ai-alignment/shared_invite/zt-3jqiicbfr-u1lLvDWy6E5WL7uucV~opw',
      metadata: [
        { label: 'Platform', value: 'Slack' },
        { label: 'Activity level', value: 'Very active' },
        { label: 'Focus', value: 'Main focus is AI safety' },
      ],
    },
    {
      id: 'lesswrong',
      name: 'LessWrong',
      tagline: 'Main forum for research and advocacy',
      description:
        'Forum dedicated to improving human reasoning and decision-making, and the primary online hub for long-form AI safety discussion and research.',
      logo: '/images/lesswrong.png',
      url: 'https://www.lesswrong.com/w/ai',
      metadata: [
        { label: 'Platform', value: 'Forum' },
        { label: 'Activity level', value: 'Very active' },
        { label: 'Focus', value: 'Partial focus on AI safety' },
      ],
    },
  ],
  relatedResources: [
    {
      title: 'Map of LessWrong groups',
      description:
        'People in Rationalist groups like these often overlap with those in AI safety',
      url: 'https://www.lesswrong.com/community',
      isExternal: true,
    },
    {
      title: 'Map of EA groups',
      description:
        'Effective Altruism groups also tend to be concerned with AI safety',
      url: 'https://forum.effectivealtruism.org/groups',
      isExternal: true,
    },
  ],
  contributeUrls: {
    suggestEntry:
      'https://airtable.com/appF8XfZUGXtfi40E/pagKhplUqu07DwVqC/form',
    suggestCorrection:
      'https://airtable.com/appF8XfZUGXtfi40E/pagndDvdya1DSqoxN/form',
    noun: 'community',
  },
}
