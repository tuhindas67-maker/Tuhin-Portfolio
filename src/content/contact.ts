export interface ContactLink {
  label: string;
  value: string;
  href: string;
  note?: string;
}

export const CONTACT_DETAILS = {
  intro:
    'For correspondence regarding writing, engineering, perfumery, or thoughtful conversation.',
  email: 'tuhindas67@gmail.com',
  location: '',
  profiles: [
    {
      label: 'Instagram',
      value: '@gentleabsurdist_',
      href: 'https://www.instagram.com/gentleabsurdist_/',
    },
    {
      label: 'Facebook',
      value: 'Tuhin Das',
      href: 'https://www.facebook.com/share/1DRzoMzVsU/',
    },
  ] as ContactLink[],
  authorPlatform: {
    label: 'Amazon Author Store',
    value: 'Explore all books on Amazon.',
    href: 'https://www.amazon.com/stores/Tuhin-Das/author/B0GD8N7ZW8/allbooks?ccs_id=3ef40af1-9c6e-412e-b0b6-8e39bf12b86b',
  },
} as const;
