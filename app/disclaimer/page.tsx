import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';

const description = `Disclaimer for ${SITE_NAME}: the information on this site is provided for general information and educational purposes only.`;

export const metadata = pageMetadata({ title: 'Disclaimer', description, path: '/disclaimer/' });

export default function DisclaimerPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: `Disclaimer — ${SITE_NAME}`, description, url: absoluteUrl('/disclaimer/') },
    breadcrumbs([['Home', '/'], ['Disclaimer', '/disclaimer/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Disclaimer</span></div>
    <header className="article-header"><span className="tag">Please read</span><h1>Disclaimer</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>The information on {SITE_NAME} is provided for general information and educational purposes only.</p>
      <p>The guides and articles on this site explain how computer science and technology work. While every effort is made to keep the information accurate and up to date, technology changes quickly, and tools and services may change their features, limits, or terms at any time. {SITE_NAME} makes no guarantee that any information on this site is complete, accurate, or suitable for your particular purpose.</p>
      <p>You use the tools and follow the guides on this site at your own risk. Always check the result before you rely on it, and keep a copy of your original files.</p>
      <p>Some articles link to free tools on MeridianParagon and to other websites. {SITE_NAME} is not responsible for the content, availability, or practices of those websites.</p>
      <p>Nothing on this site is professional advice. For health, legal, financial, or other professional matters, please consult a qualified professional.</p>
      <p>If you have a question about an article, see our <Link className="article-link" href="/contact/">contact page</Link>.</p>
    </div></div>
  </div></main>;
}
