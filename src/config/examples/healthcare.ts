/**
 * Example configuration for an "AI Healthcare RU" directory.
 * Demonstrates how to create a new directory instance by providing
 * a different SiteConfig with industry-specific sections and Airtable mappings.
 *
 * To use: copy this file to src/config/site.ts and replace the default export,
 * or set up environment-based config switching.
 */
import type { SiteConfig } from '../types'

export const healthcareConfig: SiteConfig = {
  name: 'AI Healthcare Russia',
  url: 'https://aihealthcare.ru',
  description:
    'Каталог AI-инструментов, компаний и ресурсов в сфере здравоохранения России.',
  logo: '/images/logo.svg',
  favicon: '/images/favicon.png',
  ogImage: '/images/link-preview.png',
  lang: 'ru',
  sections: [
    {
      slug: 'tools',
      name: 'AI-инструменты',
      icon: 'briefcase.svg',
      navCount: 150,
      description:
        'AI-инструменты для диагностики, лечения и управления здоровьем.',
      heading:
        'AI-инструменты, которые <span class="color-light-teal">трансформируют здравоохранение</span> в России и мире.',
      searchPlaceholder: 'Поиск по названию, описанию или категории',
      airtableTableId: 'tblXXXXXXXXXXXXXX',
      fields: [
        {
          airtableName: 'Logo',
          key: 'logo',
          label: 'Лого',
          type: 'attachment',
        },
        {
          airtableName: 'Category',
          key: 'category',
          label: 'Категория',
          type: 'string',
        },
        {
          airtableName: 'Use case',
          key: 'useCase',
          label: 'Применение',
          type: 'string',
        },
        {
          airtableName: 'Pricing',
          key: 'pricing',
          label: 'Стоимость',
          type: 'string',
        },
        { airtableName: 'URL', key: 'url', label: 'Сайт', type: 'string' },
      ],
      cardFields: ['category', 'useCase', 'pricing'],
      filters: [
        {
          title: 'Категория',
          fieldKey: 'category',
          options: [
            'Диагностика',
            'Лечение',
            'Аналитика',
            'Телемедицина',
            'Другое',
          ],
          matchMode: 'includes',
        },
        {
          title: 'Стоимость',
          fieldKey: 'pricing',
          options: ['Бесплатно', 'Freemium', 'Платно'],
          matchMode: 'exact',
        },
      ],
      contributeUrls: {
        suggestEntry: 'https://airtable.com/your-form-here',
        suggestCorrection: 'https://airtable.com/your-correction-form',
        noun: 'инструмент',
      },
    },
    {
      slug: 'companies',
      name: 'Компании',
      icon: 'globe.svg',
      navCount: 80,
      description: 'Компании, использующие AI в здравоохранении.',
      heading:
        'Компании, которые <span class="color-light-teal">внедряют AI</span> в российское здравоохранение.',
      searchPlaceholder: 'Поиск компаний',
      airtableTableId: 'tblYYYYYYYYYYYYYY',
      fields: [
        {
          airtableName: 'Logo',
          key: 'logo',
          label: 'Лого',
          type: 'attachment',
        },
        {
          airtableName: 'Sector',
          key: 'sector',
          label: 'Сектор',
          type: 'string',
        },
        {
          airtableName: 'Location',
          key: 'location',
          label: 'Город',
          type: 'string',
          isSearchable: true,
        },
        { airtableName: 'Size', key: 'size', label: 'Размер', type: 'string' },
        { airtableName: 'URL', key: 'url', label: 'Сайт', type: 'string' },
      ],
      cardFields: ['sector', 'location', 'size'],
      filters: [
        {
          title: 'Сектор',
          fieldKey: 'sector',
          options: [
            'Фармацевтика',
            'MedTech',
            'Телемедицина',
            'Страхование',
            'R&D',
          ],
          matchMode: 'includes',
        },
        {
          title: 'Город',
          fieldKey: 'location',
          options: ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Другой'],
          matchMode: 'includes',
        },
      ],
    },
    {
      slug: 'research',
      name: 'Исследования',
      icon: 'book.svg',
      navCount: 45,
      description: 'Научные статьи и исследования по AI в медицине.',
      heading:
        'Ключевые <span class="color-light-teal">исследования и публикации</span> по применению AI в здравоохранении.',
      searchPlaceholder: 'Поиск исследований',
      airtableTableId: 'tblZZZZZZZZZZZZZZ',
      fields: [
        {
          airtableName: 'Image',
          key: 'image',
          label: 'Изображение',
          type: 'attachment',
        },
        { airtableName: 'Topic', key: 'topic', label: 'Тема', type: 'string' },
        {
          airtableName: 'Authors',
          key: 'authors',
          label: 'Авторы',
          type: 'string',
          isSearchable: true,
        },
        { airtableName: 'Year', key: 'year', label: 'Год', type: 'string' },
        { airtableName: 'URL', key: 'url', label: 'Ссылка', type: 'string' },
      ],
      cardFields: ['topic', 'authors', 'year'],
      filters: [
        {
          title: 'Тема',
          fieldKey: 'topic',
          options: [
            'Диагностика',
            'Лекарства',
            'Генетика',
            'Нейронауки',
            'Другое',
          ],
          matchMode: 'includes',
        },
      ],
    },
    {
      slug: 'events',
      name: 'Мероприятия',
      icon: 'calendar.svg',
      navCount: 20,
      description: 'Конференции, митапы и вебинары по AI в здравоохранении.',
      heading:
        '<span class="color-light-teal">Конференции и мероприятия</span> по AI в здравоохранении в России.',
      searchPlaceholder: 'Поиск мероприятий',
      airtableTableId: 'tblEEEEEEEEEEEEEE',
      fields: [
        {
          airtableName: 'Logo',
          key: 'logo',
          label: 'Лого',
          type: 'attachment',
        },
        { airtableName: 'Date', key: 'date', label: 'Дата', type: 'string' },
        {
          airtableName: 'Location',
          key: 'location',
          label: 'Место',
          type: 'string',
          isSearchable: true,
        },
        {
          airtableName: 'Format',
          key: 'format',
          label: 'Формат',
          type: 'string',
        },
        {
          airtableName: 'URL',
          key: 'url',
          label: 'Регистрация',
          type: 'string',
        },
      ],
      cardFields: ['date', 'location', 'format'],
      filters: [
        {
          title: 'Формат',
          fieldKey: 'format',
          options: ['Очный', 'Онлайн', 'Гибридный'],
          matchMode: 'exact',
        },
      ],
    },
  ],
  footer: {
    groups: [
      {
        title: 'Каталог',
        links: [
          { label: 'AI-инструменты', href: '/tools' },
          { label: 'Компании', href: '/companies' },
          { label: 'Исследования', href: '/research' },
          { label: 'Мероприятия', href: '/events' },
        ],
      },
    ],
    attribution: 'Поддерживается сообществом AI в здравоохранении',
  },
}
