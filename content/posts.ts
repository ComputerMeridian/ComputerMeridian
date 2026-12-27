import HowLargeLanguageModelsWork from './posts/how-large-language-models-work.mdx';
import HowTheInternetWorks from './posts/how-the-internet-works.mdx';
import HowOperatingSystemsWork from './posts/how-operating-systems-work.mdx';
import HowEncryptionWorks from './posts/how-encryption-works.mdx';
import HowDatabasesWork from './posts/how-databases-work.mdx';
import HowWebBrowsersRenderPages from './posts/how-web-browsers-render-pages.mdx';
import HowCpusExecutePrograms from './posts/how-cpus-execute-programs.mdx';
import HowWiFiWorks from './posts/how-wi-fi-works.mdx';
import WhatIsMachineLearning from './posts/what-is-machine-learning.mdx';
import HowGitWorks from './posts/how-git-works.mdx';
import HowWebApisWork from './posts/how-web-apis-work.mdx';
import HowComputerMemoryWorks from './posts/how-computer-memory-works.mdx';
import HowCloudComputingWorks from './posts/how-cloud-computing-works.mdx';
import HowEmailWorks from './posts/how-email-works.mdx';
import HowBlockchainWorks from './posts/how-blockchain-works.mdx';
import HowCompilersWork from './posts/how-compilers-work.mdx';
import HowJavascriptEnginesWork from './posts/how-javascript-engines-work.mdx';
import HowDataCompressionWorks from './posts/how-data-compression-works.mdx';

export type Category = 'Artificial Intelligence' | 'Computer Science' | 'Cybersecurity' | 'Data Science' | 'Web Development' | 'Programming';

export type ToolLink = { name: string; url: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  /** Set when an article is meaningfully edited (YYYY-MM-DD). */
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  image: string;
  featured?: boolean;
  popular: number;
  /** Five related free tools from MeridianParagon, shown at the end of every post. */
  tools: ToolLink[];
  Content: React.ComponentType;
};

const AUTHOR = 'ComputerMeridian Team';
const INITIALS = 'CT';

export const posts: Post[] = [
  {
    slug: 'how-large-language-models-work',
    tags: ['large language models', 'transformers', 'artificial intelligence', 'machine learning'],
    title: 'How large language models actually work: tokens, transformers, and training',
    description: 'Behind every chatbot answer is a machine predicting the next word — trained on trillions of them. Here is what is really happening inside, from tokens and attention to fine-tuning and hallucinations.',
    category: 'Artificial Intelligence', date: '2026-12-27', readTime: 15, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-large-language-models-work.webp', featured: true, popular: 100,
    tools: [
      { name: 'Image Caption Generator', url: 'https://meridianparagon.com/image-caption-generator' },
      { name: 'Image to Text', url: 'https://meridianparagon.com/image-to-text' },
      { name: 'Markdown Editor', url: 'https://meridianparagon.com/markdown-editor' },
      { name: 'JSON to Code', url: 'https://meridianparagon.com/json-to-code' },
      { name: 'Regex Generator', url: 'https://meridianparagon.com/regex-generator' },
    ],
    Content: HowLargeLanguageModelsWork,
  },
  {
    slug: 'how-the-internet-works',
    tags: ['internet', 'dns', 'tcp', 'tls', 'networking'],
    title: 'How the internet really works: packets, DNS, and the TLS handshake',
    description: 'Type a URL, press Enter, and a page appears in a fraction of a second. Follow the journey: from your keyboard through DNS, TCP, and the TLS handshake to the server and back.',
    category: 'Computer Science', date: '2026-12-26', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-the-internet-works.webp', popular: 96,
    tools: [
      { name: 'DNS Lookup', url: 'https://meridianparagon.com/dns-lookup' },
      { name: 'Speed Test', url: 'https://meridianparagon.com/speed-test' },
      { name: 'QR Code Generator', url: 'https://meridianparagon.com/qr-code-generator' },
      { name: 'HTTP Status Code Reference', url: 'https://meridianparagon.com/http-status-code-reference' },
      { name: 'Base64 Encoder', url: 'https://meridianparagon.com/base64-encoder' },
    ],
    Content: HowTheInternetWorks,
  },
  {
    slug: 'how-operating-systems-work',
    tags: ['operating systems', 'kernel', 'processes', 'memory'],
    title: 'How operating systems work: kernels, processes, and memory',
    description: 'Your computer runs dozens of programs at once on one processor without falling apart. That is the operating system — the kernel, the scheduler, and virtual memory, explained from the ground up.',
    category: 'Computer Science', date: '2026-12-25', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-operating-systems-work.webp', popular: 92,
    tools: [
      { name: 'Data Size Converter', url: 'https://meridianparagon.com/data-size-converter' },
      { name: 'Speed Test', url: 'https://meridianparagon.com/speed-test' },
      { name: 'UUID Generator', url: 'https://meridianparagon.com/uuid-generator' },
      { name: 'JSON Formatter', url: 'https://meridianparagon.com/json-formatter' },
      { name: 'Base64 Encoder', url: 'https://meridianparagon.com/base64-encoder' },
    ],
    Content: HowOperatingSystemsWork,
  },
  {
    slug: 'how-encryption-works',
    tags: ['encryption', 'cryptography', 'security', 'passwords'],
    title: 'How encryption works: symmetric keys, public keys, and hashing',
    description: 'Every lock icon in your browser hides a remarkable piece of mathematics. Learn how symmetric and asymmetric encryption, hashing, and digital signatures keep your messages private.',
    category: 'Cybersecurity', date: '2026-12-24', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-encryption-works.webp', popular: 90,
    tools: [
      { name: 'Password Generator', url: 'https://meridianparagon.com/password-generator' },
      { name: 'Password Strength Checker', url: 'https://meridianparagon.com/password-strength-checker' },
      { name: 'SHA Hash Generator', url: 'https://meridianparagon.com/sha-hash-generator' },
      { name: 'QR Code Generator', url: 'https://meridianparagon.com/qr-code-generator' },
      { name: 'Basic Auth Header Generator', url: 'https://meridianparagon.com/basic-auth-header-generator' },
    ],
    Content: HowEncryptionWorks,
  },
  {
    slug: 'how-databases-work',
    tags: ['databases', 'sql', 'indexes', 'transactions'],
    title: 'How databases work: tables, indexes, and transactions',
    description: 'A database can find one row among billions in milliseconds. The secret is indexes, query planning, and transactions — plus knowing when a document database fits better than a table.',
    category: 'Data Science', date: '2026-12-23', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-databases-work.webp', popular: 88,
    tools: [
      { name: 'SQL Formatter', url: 'https://meridianparagon.com/sql-formatter' },
      { name: 'JSON Formatter', url: 'https://meridianparagon.com/json-formatter' },
      { name: 'CSV to JSON', url: 'https://meridianparagon.com/csv-to-json' },
      { name: 'JSON to CSV', url: 'https://meridianparagon.com/json-to-csv' },
      { name: 'UUID Generator', url: 'https://meridianparagon.com/uuid-generator' },
    ],
    Content: HowDatabasesWork,
  },
  {
    slug: 'how-web-browsers-render-pages',
    tags: ['browsers', 'html', 'css', 'javascript', 'rendering'],
    title: 'How web browsers render a page: parsing, layout, and paint',
    description: 'A browser turns raw HTML, CSS, and JavaScript into the page you see — in milliseconds. Follow the rendering pipeline from parsing to pixels, and learn what actually makes pages slow.',
    category: 'Web Development', date: '2026-12-22', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-web-browsers-render-pages.webp', popular: 86,
    tools: [
      { name: 'HTML Markdown Converter', url: 'https://meridianparagon.com/html-markdown-converter' },
      { name: 'HTML Minifier', url: 'https://meridianparagon.com/html-minifier' },
      { name: 'CSS HTML JS Formatter', url: 'https://meridianparagon.com/css-html-js-formatter' },
      { name: 'Color Converter', url: 'https://meridianparagon.com/color-converter' },
      { name: 'Image Compressor', url: 'https://meridianparagon.com/image-compressor' },
    ],
    Content: HowWebBrowsersRenderPages,
  },
  {
    slug: 'how-cpus-execute-programs',
    tags: ['cpu', 'processor', 'instruction set', 'registers', 'pipelining'],
    title: 'How CPUs execute programs: fetch, decode, and execute',
    description: 'A plain-English tour of the processor\'s fetch–decode–execute loop — registers, instruction sets, the memory hierarchy, pipelining, branch prediction, and multicore design — explaining why computers feel fast or slow.',
    category: 'Computer Science', date: '2026-12-21', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-cpus-execute-programs.webp', popular: 84,
    tools: [
      { name: 'Binary Hex Text Converter', url: 'https://meridianparagon.com/binary-hex-text-converter' },
      { name: 'Text to Binary Converter', url: 'https://meridianparagon.com/text-to-binary-converter' },
      { name: 'Number Base Converter', url: 'https://meridianparagon.com/number-base-converter' },
      { name: 'Data Size Converter', url: 'https://meridianparagon.com/data-size-converter' },
      { name: 'Speed Test', url: 'https://meridianparagon.com/speed-test' },
    ],
    Content: HowCpusExecutePrograms,
  },
  {
    slug: 'how-wi-fi-works',
    tags: ['wifi', 'wireless', 'networking', 'router', 'radio'],
    title: 'How Wi-Fi works: radio waves, routers, and the airwaves',
    description: 'How Wi-Fi moves data through the air — radio waves, channels, modulation, MIMO and OFDMA, joining a network, WPA2/WPA3 security, and why the signal fades in the next room.',
    category: 'Computer Science', date: '2026-12-20', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-wi-fi-works.webp', popular: 82,
    tools: [
      { name: 'Speed Test', url: 'https://meridianparagon.com/speed-test' },
      { name: 'What Is My IP', url: 'https://meridianparagon.com/what-is-my-ip' },
      { name: 'IP Lookup', url: 'https://meridianparagon.com/ip-lookup' },
      { name: 'DNS Lookup', url: 'https://meridianparagon.com/dns-lookup' },
      { name: 'CIDR Calculator', url: 'https://meridianparagon.com/cidr-calculator' },
    ],
    Content: HowWiFiWorks,
  },
  {
    slug: 'what-is-machine-learning',
    tags: ['machine learning', 'ai', 'training', 'models', 'data'],
    title: 'What is machine learning: training data, models, and predictions',
    description: 'A research-level but readable explainer of machine learning — how models learn from labelled data instead of hand-written rules, how training, loss, and gradient descent work in plain language, and how to judge a model honestly — built around a worked spam-filter example, with overfitting, evaluation metrics, common algorithms, real uses, and limits.',
    category: 'Artificial Intelligence', date: '2026-12-19', readTime: 15, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/what-is-machine-learning.webp', popular: 80,
    tools: [
      { name: 'Text Summarizer', url: 'https://meridianparagon.com/text-summarizer' },
      { name: 'Paraphrasing Tool', url: 'https://meridianparagon.com/paraphrasing-tool' },
      { name: 'Grammar Checker', url: 'https://meridianparagon.com/grammar-checker' },
      { name: 'Fake Data Generator', url: 'https://meridianparagon.com/fake-data-generator' },
      { name: 'CSV to JSON', url: 'https://meridianparagon.com/csv-to-json' },
    ],
    Content: WhatIsMachineLearning,
  },
  {
    slug: 'how-git-works',
    tags: ['git', 'version control', 'commits', 'branches', 'merging'],
    title: 'How Git works: commits, branches, and merging',
    description: 'A research-level but readable explainer of Git\'s snapshot model, commit graph, branching, merging, and remotes — built around a complete feature-branch workflow from `git init` to a merged pull request.',
    category: 'Programming', date: '2026-12-18', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-git-works.webp', popular: 78,
    tools: [
      { name: 'Gitignore Generator', url: 'https://meridianparagon.com/gitignore-generator' },
      { name: 'Code Diff Checker', url: 'https://meridianparagon.com/code-diff-checker' },
      { name: 'Text Diff', url: 'https://meridianparagon.com/text-diff' },
      { name: 'SHA Hash Generator', url: 'https://meridianparagon.com/sha-hash-generator' },
      { name: 'Markdown Editor', url: 'https://meridianparagon.com/markdown-editor' },
    ],
    Content: HowGitWorks,
  },
  {
    slug: 'how-web-apis-work',
    tags: ['api', 'rest', 'http', 'json', 'web development'],
    title: 'How web APIs work: requests, responses, and REST',
    description: 'Explains how web APIs work from the ground up — HTTP requests and responses, REST, JSON, status codes, authentication, versioning, pagination, rate limits, retries, plus GraphQL and webhooks.',
    category: 'Web Development', date: '2026-12-17', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-web-apis-work.webp', popular: 76,
    tools: [
      { name: 'API Tester', url: 'https://meridianparagon.com/api-tester' },
      { name: 'JSON Formatter', url: 'https://meridianparagon.com/json-formatter' },
      { name: 'JSON Validator', url: 'https://meridianparagon.com/json-validator' },
      { name: 'Basic Auth Header Generator', url: 'https://meridianparagon.com/basic-auth-header-generator' },
      { name: 'cURL to Code Converter', url: 'https://meridianparagon.com/curl-to-code-converter' },
    ],
    Content: HowWebApisWork,
  },
  {
    slug: 'how-computer-memory-works',
    tags: ['memory', 'ram', 'cache', 'storage', 'ssd'],
    title: 'How computer memory works: RAM, cache, and storage',
    description: 'Explains the memory hierarchy from CPU registers through L1/L2/L3 cache, RAM, virtual memory and swap, down to HDDs and SSDs — plus memory leaks, buffer overflows, fragmentation, and ECC memory.',
    category: 'Computer Science', date: '2026-12-16', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-computer-memory-works.webp', popular: 74,
    tools: [
      { name: 'Data Size Converter', url: 'https://meridianparagon.com/data-size-converter' },
      { name: 'Binary Hex Text Converter', url: 'https://meridianparagon.com/binary-hex-text-converter' },
      { name: 'Number Base Converter', url: 'https://meridianparagon.com/number-base-converter' },
      { name: 'Speed Test', url: 'https://meridianparagon.com/speed-test' },
      { name: 'Image Compressor', url: 'https://meridianparagon.com/image-compressor' },
    ],
    Content: HowComputerMemoryWorks,
  },
  {
    slug: 'how-cloud-computing-works',
    tags: ['cloud computing', 'servers', 'virtualization', 'saas', 'data centers'],
    title: 'What is cloud computing: servers, virtualization, and the cloud',
    description: 'How cloud computing really works — from data centers and virtualization through IaaS, PaaS, and SaaS to scaling, reliability, and costs — explaining why renting shared computers beat owning them.',
    category: 'Computer Science', date: '2026-12-15', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-cloud-computing-works.webp', popular: 72,
    tools: [
      { name: 'Speed Test', url: 'https://meridianparagon.com/speed-test' },
      { name: 'DNS Lookup', url: 'https://meridianparagon.com/dns-lookup' },
      { name: 'What Is My IP', url: 'https://meridianparagon.com/what-is-my-ip' },
      { name: 'Data Size Converter', url: 'https://meridianparagon.com/data-size-converter' },
      { name: 'Ping Port Checker', url: 'https://meridianparagon.com/ping-port-checker' },
    ],
    Content: HowCloudComputingWorks,
  },
  {
    slug: 'how-email-works',
    tags: ['email', 'smtp', 'imap', 'spam', 'protocols'],
    title: 'How email works: from send to inbox',
    description: 'The full journey of an email — from the SMTP conversation and DNS MX lookups through POP3 vs IMAP, attachments via MIME, spam filtering, and encryption — explaining why a 1980s protocol still runs the world\'s serious communication.',
    category: 'Computer Science', date: '2026-12-14', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-email-works.webp', popular: 70,
    tools: [
      { name: 'Base64 Encoder', url: 'https://meridianparagon.com/base64-encoder' },
      { name: 'Password Generator', url: 'https://meridianparagon.com/password-generator' },
      { name: 'Text to Binary Converter', url: 'https://meridianparagon.com/text-to-binary-converter' },
      { name: 'URL Encoder', url: 'https://meridianparagon.com/url-encoder' },
      { name: 'Word Counter', url: 'https://meridianparagon.com/word-counter' },
    ],
    Content: HowEmailWorks,
  },
  {
    slug: 'how-blockchain-works',
    tags: ['blockchain', 'hashes', 'consensus', 'cryptography', 'distributed ledger'],
    title: 'How blockchain works: blocks, hashes, and consensus',
    description: 'A plain-English tour of the shared ledger idea — hashes and the avalanche effect, how blocks chain together, digital signatures, proof of work vs. proof of stake, smart contracts, and where blockchains are (and are not) the right tool.',
    category: 'Cybersecurity', date: '2026-12-13', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-blockchain-works.webp', popular: 68,
    tools: [
      { name: 'SHA Hash Generator', url: 'https://meridianparagon.com/sha-hash-generator' },
      { name: 'Password Generator', url: 'https://meridianparagon.com/password-generator' },
      { name: 'Password Strength Checker', url: 'https://meridianparagon.com/password-strength-checker' },
      { name: 'JWT Decoder', url: 'https://meridianparagon.com/jwt-decoder' },
      { name: 'QR Code Generator', url: 'https://meridianparagon.com/qr-code-generator' },
    ],
    Content: HowBlockchainWorks,
  },
  {
    slug: 'how-compilers-work',
    tags: ['compilers', 'programming languages', 'machine code', 'parsing', 'optimization'],
    title: 'How compilers work: from source code to machine code',
    description: 'How a compiler turns human-friendly code into machine code — lexing, parsing, semantic analysis, intermediate representation, optimization, and code generation — plus compilers vs. interpreters and JIT compilation.',
    category: 'Programming', date: '2026-12-12', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-compilers-work.webp', popular: 66,
    tools: [
      { name: 'Code Beautifier', url: 'https://meridianparagon.com/code-beautifier' },
      { name: 'Code Diff Checker', url: 'https://meridianparagon.com/code-diff-checker' },
      { name: 'Regex Generator', url: 'https://meridianparagon.com/regex-generator' },
      { name: 'Regex Tester', url: 'https://meridianparagon.com/regex-tester' },
      { name: 'JSON to Code', url: 'https://meridianparagon.com/json-to-code' },
    ],
    Content: HowCompilersWork,
  },
  {
    slug: 'how-javascript-engines-work',
    tags: ['javascript', 'event loop', 'engines', 'async', 'v8'],
    title: 'How JavaScript engines work: the event loop explained',
    description: 'How a JavaScript engine runs your code — parsing, JIT compilation, the call stack, and the event loop — and why timers, promises, and rendering behave the way they do.',
    category: 'Web Development', date: '2026-12-11', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-javascript-engines-work.webp', popular: 64,
    tools: [
      { name: 'JavaScript Minifier', url: 'https://meridianparagon.com/javascript-minifier' },
      { name: 'CSS HTML JS Formatter', url: 'https://meridianparagon.com/css-html-js-formatter' },
      { name: 'JSON Formatter', url: 'https://meridianparagon.com/json-formatter' },
      { name: 'JSON Validator', url: 'https://meridianparagon.com/json-validator' },
      { name: 'JSON to Code', url: 'https://meridianparagon.com/json-to-code' },
    ],
    Content: HowJavascriptEnginesWork,
  },
  {
    slug: 'how-data-compression-works',
    tags: ['compression', 'zip', 'jpeg', 'video', 'algorithms'],
    title: 'How data compression works: ZIP, JPEG, and video',
    description: 'How compression shrinks text, photos, music, and video — from ZIP and Huffman coding to JPEG, video codecs, and the entropy limit that no compressor can beat.',
    category: 'Data Science', date: '2026-12-10', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-data-compression-works.webp', popular: 62,
    tools: [
      { name: 'Image Compressor', url: 'https://meridianparagon.com/image-compressor' },
      { name: 'Video Compressor', url: 'https://meridianparagon.com/video-compressor' },
      { name: 'Compress PDF', url: 'https://meridianparagon.com/compress-pdf' },
      { name: 'Compress Image to KB', url: 'https://meridianparagon.com/compress-image-to-kb' },
      { name: 'Audio Compressor', url: 'https://meridianparagon.com/audio-compressor' },
    ],
    Content: HowDataCompressionWorks,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
