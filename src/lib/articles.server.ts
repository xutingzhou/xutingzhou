import fs from 'node:fs'
import path from 'node:path'
import type { Article, ArticleWithSlug } from './articles'

const CONTENT_CATEGORIES = ['articles', 'life'] as const
const APP_DIR = path.join(process.cwd(), 'src', 'app')

type ParsedValue =
  | string
  | number
  | boolean
  | null
  | ParsedValue[]
  | { [key: string]: ParsedValue }

function parseJsObjectLiteral(source: string): Record<string, ParsedValue> {
  let index = 0

  function skipWhitespaceAndComments() {
    while (index < source.length) {
      const ch = source[index]
      if (/\s/.test(ch)) {
        index++
        continue
      }
      if (ch === '/' && source[index + 1] === '/') {
        index += 2
        while (index < source.length && source[index] !== '\n') index++
        continue
      }
      if (ch === '/' && source[index + 1] === '*') {
        index += 2
        while (
          index < source.length &&
          !(source[index] === '*' && source[index + 1] === '/')
        ) {
          index++
        }
        index += 2
        continue
      }
      break
    }
  }

  function parseString(): string {
    const quote = source[index]
    index++
    let result = ''
    while (index < source.length) {
      const ch = source[index]
      if (ch === '\\') {
        index++
        const next = source[index]
        switch (next) {
          case 'n':
            result += '\n'
            break
          case 'r':
            result += '\r'
            break
          case 't':
            result += '\t'
            break
          default:
            result += next ?? ''
        }
        index++
        continue
      }
      if (ch === quote) {
        index++
        return result
      }
      result += ch
      index++
    }
    throw new Error('Unterminated string literal')
  }

  function parseIdentifier(): string {
    const start = index
    while (index < source.length && /[A-Za-z0-9_$]/.test(source[index])) {
      index++
    }
    return source.slice(start, index)
  }

  function parseValue(): ParsedValue {
    skipWhitespaceAndComments()
    const ch = source[index]

    if (ch === '"' || ch === "'") {
      return parseString()
    }
    if (ch === '[') {
      return parseArray()
    }
    if (ch === '{') {
      return parseObject()
    }
    if (ch === '-' || (ch >= '0' && ch <= '9')) {
      const start = index
      index++
      while (index < source.length && /[0-9.]/.test(source[index])) index++
      return Number(source.slice(start, index))
    }

    const ident = parseIdentifier()
    if (ident === 'true') return true
    if (ident === 'false') return false
    if (ident === 'null') return null
    throw new Error(`Unexpected token "${ident || ch}" at index ${index}`)
  }

  function parseArray(): ParsedValue[] {
    index++ // skip '['
    const arr: ParsedValue[] = []
    while (index < source.length) {
      skipWhitespaceAndComments()
      if (source[index] === ']') {
        index++
        return arr
      }
      arr.push(parseValue())
      skipWhitespaceAndComments()
      if (source[index] === ',') {
        index++
      }
    }
    throw new Error('Unterminated array literal')
  }

  function parseObject(): Record<string, ParsedValue> {
    index++ // skip '{'
    const obj: Record<string, ParsedValue> = {}
    while (index < source.length) {
      skipWhitespaceAndComments()
      if (source[index] === '}') {
        index++
        return obj
      }
      const key =
        source[index] === '"' || source[index] === "'"
          ? parseString()
          : parseIdentifier()
      if (!key) {
        throw new Error(`Expected object key at index ${index}`)
      }
      skipWhitespaceAndComments()
      if (source[index] !== ':') {
        throw new Error(`Expected ":" after key "${key}" at index ${index}`)
      }
      index++
      obj[key] = parseValue()
      skipWhitespaceAndComments()
      if (source[index] === ',') {
        index++
      }
    }
    throw new Error('Unterminated object literal')
  }

  skipWhitespaceAndComments()
  if (source[index] !== '{') {
    throw new Error('Expected object literal')
  }
  return parseObject()
}

function extractArticleObjectSource(raw: string): string | null {
  const match = raw.match(/export\s+const\s+article\s*=\s*/)
  if (!match || match.index === undefined) {
    return null
  }
  const start = match.index + match[0].length
  if (raw[start] !== '{') {
    return null
  }

  let depth = 0
  let inQuote: string | null = null
  for (let i = start; i < raw.length; i++) {
    const ch = raw[i]
    if (inQuote) {
      if (ch === '\\') {
        i++
        continue
      }
      if (ch === inQuote) {
        inQuote = null
      }
      continue
    }
    if (ch === '"' || ch === "'") {
      inQuote = ch
      continue
    }
    if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth === 0) {
        return raw.slice(start, i + 1)
      }
    }
  }
  return null
}

function collectMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  const results: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectMdxFiles(fullPath))
    } else if (entry.name === 'page.mdx') {
      results.push(fullPath)
    }
  }
  return results
}

function loadAllArticlesFromDisk(): ArticleWithSlug[] {
  const articles: ArticleWithSlug[] = []

  for (const category of CONTENT_CATEGORIES) {
    const categoryDir = path.join(APP_DIR, category)
    const files = collectMdxFiles(categoryDir)

    for (const filePath of files) {
      const raw = fs.readFileSync(filePath, 'utf8')
      const objectSource = extractArticleObjectSource(raw)
      if (!objectSource) {
        continue
      }

      const parsed = parseJsObjectLiteral(objectSource)
      if (parsed.private === true) {
        continue
      }

      const relativeDir = path
        .relative(APP_DIR, path.dirname(filePath))
        .split(path.sep)
        .join('/')

      articles.push({
        title: String(parsed.title ?? ''),
        description: String(parsed.description ?? ''),
        author: String(parsed.author ?? 'Jimmy Xu'),
        date: String(parsed.date ?? ''),
        tags: Array.isArray(parsed.tags)
          ? parsed.tags.map((t) => String(t))
          : [],
        private: false,
        slug: relativeDir,
        category,
      })
    }
  }

  return articles.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}

let cachedArticles: ArticleWithSlug[] | null = null

export function getAllArticles(): ArticleWithSlug[] {
  if (process.env.NODE_ENV === 'production' && cachedArticles) {
    return cachedArticles
  }
  const articles = loadAllArticlesFromDisk()
  if (process.env.NODE_ENV === 'production') {
    cachedArticles = articles
  }
  return articles
}

export function getArticlesByCategory(category: string): ArticleWithSlug[] {
  return getAllArticles().filter((article) => article.category === category)
}

export function findArticleMeta(article: Article): ArticleWithSlug | undefined {
  return getAllArticles().find(
    (item) => item.title === article.title && item.date === article.date,
  )
}
