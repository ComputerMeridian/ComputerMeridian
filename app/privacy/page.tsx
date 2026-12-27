import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';

const description = `Privacy policy for ${SITE_NAME}: what information is collected when you visit, how it is used, and your choices.`;

export const metadata = pageMetadata({ title: 'Privacy Policy', description, path: '/privacy/' });

export default function PrivacyPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: `Privacy Policy — ${SITE_NAME}`, description, url: absoluteUrl('/privacy/') },
    breadcrumbs([['Home', '/'], ['Privacy Policy', '/privacy/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Privacy Policy</span></div>
    <header className="article-header"><span className="tag">Last updated: December 27, 2026</span><h1>Privacy Policy</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>{SITE_NAME} respects your privacy. This page explains what information is collected when you visit this site and how it is used.</p>
      <h2 className="article-h2">Information we collect</h2>
      <p>This site may collect standard, non-personal information automatically, such as the pages you visit, the time of your visit, the type of browser you use, and the country or region you visit from. This information is collected in aggregate form through analytics tools and is used only to understand how readers use the site and to improve it.</p>
      <p>This site does not ask you for your name, email address, phone number, or any other personal information in its articles. If you subscribe to the newsletter, the email address you provide is used only to send you new articles.</p>
      <h2 className="article-h2">Cookies</h2>
      <p>This site may use cookies, including cookies from third-party services such as analytics and advertising providers, to understand traffic and to show advertisements. Cookies are small files stored on your device. You can delete or block cookies in your browser settings at any time. The theme preference (light or dark) is stored in your browser only.</p>
      <h2 className="article-h2">Third-party services</h2>
      <p>This site may use services provided by Google, including Google Analytics and Google AdSense. These services may collect information as described in Google&apos;s own privacy policy. Links on this site may lead to other websites, including MeridianParagon. Those websites have their own privacy policies, and this site is not responsible for their content or practices.</p>
      <h2 className="article-h2">Advertising</h2>
      <p>Third-party vendors, including Google, use cookies to serve ads based on your visits to this site and other websites. You can opt out of personalised advertising by visiting Google Ads Settings.</p>
      <h2 className="article-h2">Children&apos;s privacy</h2>
      <p>This site is not directed at children under the age of 13, and it does not knowingly collect personal information from children.</p>
      <h2 className="article-h2">Changes to this policy</h2>
      <p>This privacy policy may be updated from time to time. The date at the top of this page shows when it was last updated.</p>
    </div></div>
  </div></main>;
}
