export interface ContactLink {
  label: string;
  value: string;
  href: string;
  note?: string;
}

/**
 * Centralized editable contact file.
 * Do not invent email addresses, phone numbers, or social profiles.
 * Add only details you explicitly choose to publish publicly.
 */
export const CONTACT_DETAILS = {
  intro:
    'This contact ledger stays deliberately quiet. Only details explicitly entered in src/content/contact.ts appear here.',
  email: '',
  location: '',
  profiles: [] as ContactLink[],
  authorPlatform: {
    label: 'Amazon Author Store',
    value: 'Explore all books on Amazon.',
    href: 'https://www.amazon.com/stores/Tuhin-Das/author/B0GD8N7ZW8/allbooks?ccs_id=3ef40af1-9c6e-412e-b0b6-8e39bf12b86b',
  },
} as const;
