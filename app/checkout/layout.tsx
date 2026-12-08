import type { ReactNode } from 'react';
import { meta } from '@/lib/seo';
import { SITE } from '@/config/site';

// The checkout page is a client component, so its metadata lives here. It is blocked in robots.txt and noindex,
// but still gets its own title, description and canonical so it never falls back to the home page copy.
export const metadata = meta({
  title: 'Checkout',
  description: 'Checkout for golf buggies, golf carts and parts. Pay by bank transfer, PayID or crypto. Free delivery over $1,000 to major metro areas and depots.',
  path: '/checkout/',
  noindex: true,
});

// Breadcrumb structured data to match the visible trail in page.tsx.
const crumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
    { '@type': 'ListItem', position: 2, name: 'Cart', item: SITE.url + '/shop/' },
    { '@type': 'ListItem', position: 3, name: 'Checkout', item: SITE.url + '/checkout/' },
  ],
};

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {children}
    </>
  );
}
