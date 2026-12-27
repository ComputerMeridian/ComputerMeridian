import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, photo, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from '@/content/site';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';
import { StoryExplorer } from '@/components/StoryExplorer';
import { Newsletter } from '@/components/Newsletter';

const featured = posts.find((post) => post.featured)!;
const sideStories = posts.filter((post) => post.slug !== featured.slug).slice(0, 2);

export const metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/', absoluteTitle: true });

export default function HomePage() {
  return <main id="home">
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: SITE_NAME, url: absoluteUrl('/'), logo: { '@type': 'ImageObject', url: absoluteUrl('/icons/icon-512.png') } },
      { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') } },
      { '@type': 'Blog', '@id': absoluteUrl('/#blog'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') }, blogPost: posts.slice(0, 10).map((post) => ({ '@type': 'BlogPosting', headline: post.title, url: absoluteUrl(`/posts/${post.slug}/`), datePublished: post.date })) },
    ] }}/>
    <section className="wrap hero"><div><div className="eyebrow">Computer science &amp; technology · Est. 2026</div><h1>How technology<br/>actually <em>works.</em></h1><p className="hero-copy">Research-level guides to AI, the internet, operating systems, encryption, databases, and the web — explained in plain English, with the depth the subject deserves.</p><div className="hero-meta"><div className="avatar-stack"><img className="avatar" src={photo('/images/profile.png', 120)} alt="ComputerMeridian" width={31} height={31}/></div><small><strong>Made for the curious.</strong><br/>New deep dives, every week.</small></div></div>
      <div className="hero-visual"><img src={photo('/images/hero-tech.webp', 1200)} sizes="(max-width: 640px) 100vw, 560px" width={1200} height={860} fetchPriority="high" alt="A desk with a laptop showing code and diagrams"/><span className="hero-stamp">The Sunday Edit · New</span><div className="hero-caption"><span>Editor&apos;s letter · {featured.readTime} min read</span><h3>{featured.title}</h3><Link href={`/posts/${featured.slug}/`}>Read the feature ↗</Link></div><div className="floating-note"><strong>12.27</strong>Issue / 2026</div></div>
    </section>
    <div className="ticker"><div className="wrap ticker-inner"><span className="ticker-label">ON OUR RADAR</span><div className="ticker-topics"><span>Artificial Intelligence</span><span>Operating Systems</span><span>Cybersecurity</span><span>Databases</span><span>Web Browsers</span></div></div></div>
    <section className="wrap" id="stories"><div className="section-head"><div><div className="eyebrow">A considered collection</div><h2>Stories worth your time.</h2></div><p>Fresh thinking, carefully selected.</p></div>
      <div className="feature-row"><article className="feature-card"><Link className="feature-image" href={`/posts/${featured.slug}/`}><img loading="lazy" width={900} height={600} src={photo(featured.image, 900)} alt={featured.title}/></Link><div className="feature-content"><span className="tag">{featured.category} · Featured</span><h3><Link href={`/posts/${featured.slug}/`}>{featured.title}</Link></h3><p>{featured.description}</p><div className="byline"><span className="mini">{featured.authorInitials}</span><span>{featured.author} · {featured.readTime} min read</span></div></div></article>
        <div className="feature-side">{sideStories.map((post) => <article className="mini-feature" key={post.slug}><Link href={`/posts/${post.slug}/`}><img loading="lazy" width={112} height={112} src={photo(post.image, 400)} alt={post.title}/></Link><div><span className="tag">{post.category}</span><h3><Link href={`/posts/${post.slug}/`}>{post.title}</Link></h3><small>{post.readTime} min read · {post.date}</small></div></article>)}</div>
      </div>
      <StoryExplorer/>
    </section>
    <section className="wrap split-section"><Newsletter/><div className="editor-card" id="about"><div><div className="eyebrow">A note from the editors</div><div className="editor-top" style={{marginTop:22}}><img className="editor-avatar" src={photo('/images/profile.png', 120)} alt="ComputerMeridian" width={58} height={58}/><div><strong className="editor-name">The ComputerMeridian team</strong><div className="editor-sub">Independent by nature. Curious by default.</div></div></div><h3>We believe good ideas deserve room to breathe.</h3><p>ComputerMeridian is a journal of computer science and technology. We explain how the systems around us actually work — from AI models and operating systems to encryption and databases — with research-level depth and plain English.</p></div><Link className="editor-link" href="/about/">A little more about us ↗</Link></div></section>
    <section className="wrap" id="topics"><div className="section-head"><div><div className="eyebrow">Find your next rabbit hole</div><h2>Explore by topic.</h2></div><p>Follow what makes you curious.</p></div><div className="topic-strip">{topics.map((topic) => <Link className="topic" href={topicPath(topic.name)} key={topic.slug}>{topic.name}<span>{String(posts.filter((post) => post.category === topic.name).length).padStart(2, '0')} ↗</span></Link>)}</div></section>
  </main>;
}
