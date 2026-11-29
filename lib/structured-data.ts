import { bakery, DAY_CODES, hasOpeningHours } from '../content/bakery';
import { bakes } from '../content/bakes';
import { absoluteUrl } from './paths';
import { site } from './site';

/** schema.org Bakery for search engines and maps. Built from the same content as the pages. */
export function bakeryStructuredData() {
  const url = absoluteUrl('/');
  const address = bakery.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: site.name,
    description: site.description || bakery.introduction,
    ...(url ? { url, hasMenu: absoluteUrl('/bakes/') } : {}),
    email: bakery.email,
    ...(bakery.phone ? { telephone: bakery.phone } : {}),
    servesCuisine: ['Bakery', 'Sourdough bread', 'Pastries', 'Cakes'],
    priceRange: '$',
    currenciesAccepted: bakes.currency,
    ...(address ? { address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.locality,
      ...(address.region ? { addressRegion: address.region } : {}),
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.country,
    } } : {}),
    ...(hasOpeningHours ? {
      openingHours: bakery.hours.filter(entry => entry.opens && entry.closes)
        .map(entry => `${DAY_CODES[entry.day]} ${entry.opens}-${entry.closes}`),
    } : {}),
    sameAs: bakery.links.filter(link => link.url.trim()).map(link => link.url),
  };
}

/** JSON for an inline <script type="application/ld+json">, safe against closing the script tag. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
