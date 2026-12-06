import { headers } from 'next/headers';
import { cache } from 'react';
import content from './final-content.json';
import { isLocale, type Locale } from './site-details';

export type SiteContent = (typeof content)['en'];

export const getSiteContent = cache(async (): Promise<{ locale: Locale; copy: SiteContent }> => {
  const requested = (await headers()).get('x-7raa-language');
  const locale = isLocale(requested) ? requested : 'en';
  return { locale, copy: content[locale] };
});
