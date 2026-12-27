import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl, photo, SITE_NAME } from '@/content/site';
import { authors, authorPath, topics, topicPath } from '@/content/taxonomy';

const description = `${SITE_NAME} is a journal of computer science and technology. We explain how the systems around us actually work — in depth, in plain English, for readers everywhere.`;

export const metadata = pageMetadata({ title: 'About', description, path: '/about/' });

export default function AboutPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'AboutPage', name: `About ${SITE_NAME}`, description, url: absoluteUrl('/about/') },
    breadcrumbs([['Home', '/'], ['About', '/about/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></div>
    <header className="article-header"><span className="tag">A note from the editors</span><h1>About {SITE_NAME}</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>Technology is everywhere, but explanations of how it works are usually either too shallow or too dense. {SITE_NAME} exists to fix that. Every article goes deep — how large language models predict the next word, how the internet moves a packet from your keyboard to a server, how an operating system juggles a hundred programs — while staying readable for anyone who is curious.</p>
      <p>All of our articles are about computer science and technology. No filler, no thin summaries. Each one is written to the standard of a research guide: mechanisms explained, trade-offs examined, and common misunderstandings corrected.</p>
      <h2 className="article-h2">What we cover</h2>
      <ul>{topics.map((topic) => <li key={topic.slug}><Link className="article-link" href={topicPath(topic.name)}>{topic.name}</Link> — {topic.description}</li>)}</ul>
      <h2 className="article-h2">Free tools</h2>
      <p>At the end of every article you will find five free tools related to the topic, from <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a> — a free online toolkit with hundreds of tools that run in your browser, no sign-up needed.</p>
      <h2 className="article-h2">Our writers</h2>
      <ul>{authors.map((author) => <li key={author.slug}><img src={photo('/images/profile.png', 120)} alt={author.name} width={40} height={40} style={{ borderRadius: '50%', verticalAlign: 'middle', marginRight: 10 }}/><Link className="article-link" href={authorPath(author.name)}>{author.name}</Link></li>)}</ul>
      <h2 className="article-h2">Get in touch</h2>
      <p>Questions, corrections, or a topic you would like us to cover? See our <Link className="article-link" href="/contact/">contact page</Link>.</p>
    </div></div>
  </div></main>;
}
