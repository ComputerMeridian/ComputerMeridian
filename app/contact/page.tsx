import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';

const description = `Contact ${SITE_NAME} — questions, corrections, and topic suggestions for our computer science and technology journal.`;

export const metadata = pageMetadata({ title: 'Contact', description, path: '/contact/' });

export default function ContactPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ContactPage', name: `Contact ${SITE_NAME}`, description, url: absoluteUrl('/contact/') },
    breadcrumbs([['Home', '/'], ['Contact', '/contact/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div>
    <header className="article-header"><span className="tag">Say hello</span><h1>Contact</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>We read every message. Write to us about:</p>
      <ul>
        <li>A question about an article — or a correction if you spotted a mistake.</li>
        <li>A topic you would like us to cover in depth.</li>
        <li>A tool you would like to see linked from an article.</li>
      </ul>
      <h2 className="article-h2">How to reach us</h2>
      <p>The fastest way to reach us is through our companion site, <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a> — the free online toolkit behind the tools linked at the end of every article. You can also subscribe to the newsletter on the <Link className="article-link" href="/#newsletter">homepage</Link> to hear about new articles first.</p>
      <p>Please do not send passwords, personal documents, or other sensitive information.</p>
    </div></div>
  </div></main>;
}
