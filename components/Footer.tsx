import Link from 'next/link';
import { BASE_PATH } from '@/content/site';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">C</span> ComputerMeridian.</Link><p>A journal of computer science and technology. Research-level guides to how AI, the internet, operating systems, encryption, databases, and the web actually work.</p><div className="socials"><a href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon — free online tools ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest stories</Link><Link href="/#topics">Topics</Link><Link href="/about/">Our story</Link><Link href="/#newsletter">Newsletter</Link></div>
    <div><h4>Discover</h4><Link href="/topics/artificial-intelligence/">Artificial Intelligence</Link><Link href="/topics/computer-science/">Computer Science</Link><Link href="/topics/cybersecurity/">Cybersecurity</Link><Link href="/topics/data-science/">Data Science</Link><Link href="/topics/web-development/">Web Development</Link><Link href="/topics/programming/">Programming</Link></div>
    <div><h4>The details</h4><Link href="/contact/">Contact</Link><Link href="/privacy/">Privacy policy</Link><Link href="/terms/">Terms of use</Link><Link href="/disclaimer/">Disclaimer</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} ComputerMeridian Journal. Made with curiosity.</span><span>Free tools: <a href="https://meridianparagon.com" target="_blank" rel="noopener">meridianparagon.com ↗</a></span></div></div></footer>;
}
