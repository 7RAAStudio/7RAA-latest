export const languages = [
  ['en', 'English'], ['ta', 'தமிழ்'], ['si', 'සිංහල'], ['de', 'Deutsch'],
  ['fr', 'Français'], ['nl', 'Nederlands'], ['ar', 'العربية'],
] as const;

export type Locale = (typeof languages)[number][0];

export function isLocale(value: string | null | undefined): value is Locale {
  return languages.some(([code]) => code === value);
}

export const site = {
  url: 'https://7raa.com',
  email: 'info@7raa.com',
  phone: '+94701111055',
  phoneDisplay: '+94 70 1111 055',
  whatsapp: 'https://wa.me/94701111055',
  map: 'https://maps.google.com/?q=Maradana+Road,+Colombo+01000',
};

export const socials = [
  ['LinkedIn', 'https://www.linkedin.com/company/7raa'],
  ['Instagram', 'https://www.instagram.com/7RAA.Studio'],
  ['Facebook', 'https://www.facebook.com/7RAAStudio'],
  ['YouTube', 'https://www.youtube.com/@7RAAStudio'],
  ['TikTok', 'https://www.tiktok.com/@7RAAStudio'],
  ['X', 'https://www.twitter.com/7RAAStudio'],
  ['Google Business', 'https://share.google/pss0coYtg99BnHQDe'],
];
