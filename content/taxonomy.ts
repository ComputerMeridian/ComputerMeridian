import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'How AI systems work — language models, machine learning, and what they can and cannot do.' },
  { name: 'Computer Science', slug: 'computer-science', description: 'The fundamentals: operating systems, networks, algorithms, and how computers actually work.' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Encryption, passwords, and how to keep accounts and data safe online.' },
  { name: 'Data Science', slug: 'data-science', description: 'Databases, data formats, and how information is stored, queried, and understood.' },
  { name: 'Web Development', slug: 'web-development', description: 'How browsers, HTML, CSS, and JavaScript turn code into the pages you see.' },
  { name: 'Programming', slug: 'programming', description: 'Writing code well — languages, tools, and the craft of software development.' },
];

export const authors = [
  { name: 'ComputerMeridian Team', slug: 'computermeridian-team', initials: 'CT' },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
