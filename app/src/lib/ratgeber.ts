import matter from 'gray-matter'

export interface Article {
  slug: string
  title: string
  description: string
  date: string
  author: string
  readingTime: number
  keywords: string[]
  content: string
}

const modules = import.meta.glob('../content/ratgeber/*.md', {
  query: '?raw',
  eager: true,
}) as Record<string, { default: string }>

function parseArticle(filePath: string, raw: string): Article {
  const { data, content } = matter(raw)
  const slug = filePath.split('/').pop()!.replace(/\.md$/, '')
  return {
    slug: data.slug || slug,
    title: data.title || '',
    description: data.description || '',
    date: data.date || '',
    author: data.author || 'Christoph Sacher',
    readingTime: data.readingTime || 5,
    keywords: data.keywords || [],
    content,
  }
}

export function getAllArticles(): Article[] {
  return Object.entries(modules)
    .map(([path, mod]) => parseArticle(path, mod.default))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find(a => a.slug === slug)
}

export function getAllSlugs(): string[] {
  return getAllArticles().map(a => a.slug)
}
