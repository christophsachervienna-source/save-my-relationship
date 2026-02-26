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

function parseFrontmatter(raw: string): { data: Record<string, any>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) return { data: {}, content: raw }

  const yamlBlock = match[1]
  const content = match[2]
  const data: Record<string, any> = {}

  for (const line of yamlBlock.split(/\r?\n/)) {
    const m = line.match(/^(\w+):\s*(.+)$/)
    if (!m) continue
    const [, key, rawVal] = m
    let val: any = rawVal.replace(/^["']|["']$/g, '')
    if (val.startsWith('[')) {
      try { val = JSON.parse(val.replace(/'/g, '"')) } catch { /* keep as string */ }
    } else if (!isNaN(Number(val)) && val !== '') {
      val = Number(val)
    }
    data[key] = val
  }

  return { data, content }
}

function parseArticle(filePath: string, raw: string): Article {
  const { data, content } = parseFrontmatter(raw)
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
