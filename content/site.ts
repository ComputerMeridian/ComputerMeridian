// Set NEXT_PUBLIC_SITE_URL to the real address before building, e.g. https://username.github.io/ComputerMeridian
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const SITE_NAME = 'ComputerMeridian';
export const SITE_TITLE = 'ComputerMeridian — Computer science and technology, explained in depth';
export const SITE_DESCRIPTION = 'Research-level guides to computer science and technology: how AI, the internet, operating systems, encryption, databases and the web actually work — in plain English, for readers everywhere.';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// An image is either your own file in public/ (starts with "/") or an Unsplash photo ID.
const isLocal = (image: string) => image.startsWith('/');
const unsplash = (id: string, query: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&${query}`;

/** Full address, for social previews, schema, sitemap and feeds. */
export const imageUrl = (image: string) => isLocal(image) ? absoluteUrl(image) : unsplash(image, 'w=1200&h=630&q=85');
/** Address for an <img> on the page. */
export const photo = (image: string, width: number, quality = 80) => isLocal(image) ? `${BASE_PATH}${image}` : unsplash(image, `w=${width}&q=${quality}`);
export const photoSet = (image: string, widths: number[]) => isLocal(image) ? undefined : widths.map((width) => `${photo(image, width)} ${width}w`).join(', ');
