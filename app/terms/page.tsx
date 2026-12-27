import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';

const description = `Terms of use for ${SITE_NAME}: the rules for reading, sharing, and reusing the content on this site.`;

export const metadata = pageMetadata({ title: 'Terms of Use', description, path: '/terms/' });

export default function TermsPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: `Terms of Use — ${SITE_NAME}`, description, url: absoluteUrl('/terms/') },
    breadcrumbs([['Home', '/'], ['Terms of Use', '/terms/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Terms of Use</span></div>
    <header className="article-header"><span className="tag">Last updated: December 27, 2026</span><h1>Terms of Use</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>By using {SITE_NAME}, you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2 className="article-h2">Using the site</h2>
      <p>You may read the articles on this site for personal, non-commercial use. You may share a link to any article. You may quote short passages with attribution and a link back to the original article.</p>
      <h2 className="article-h2">What you may not do</h2>
      <p>You may not republish full articles, copy the site&apos;s design or content wholesale, or present this site&apos;s content as your own. You may not use the site in a way that breaks the law, harms other users, or disrupts the service. Automated scraping of the whole site is not permitted.</p>
      <h2 className="article-h2">Content and accuracy</h2>
      <p>Articles are provided for education and general information. They are not professional advice, and we do not guarantee that they are complete or error-free. See our <Link className="article-link" href="/disclaimer/">disclaimer</Link> for details.</p>
      <h2 className="article-h2">External links</h2>
      <p>Articles link to free tools on MeridianParagon and to other websites. We are not responsible for the content or practices of external sites, and a link is not an endorsement of everything on that site.</p>
      <h2 className="article-h2">Changes</h2>
      <p>These terms may change from time to time. The date at the top of this page shows when they were last updated. Continued use of the site after a change means you accept the new terms.</p>
    </div></div>
  </div></main>;
}
