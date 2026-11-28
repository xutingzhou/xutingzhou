import fs from 'node:fs'
import { globby } from 'globby'

function extractArticleObjectSource(raw) {
  const match = raw.match(/export\s+const\s+article\s*=\s*/)
  if (!match || match.index === undefined) return null
  const start = match.index + match[0].length
  if (raw[start] !== '{') return null

  let depth = 0
  let inQuote = null
  for (let i = start; i < raw.length; i++) {
    const ch = raw[i]
    if (inQuote) {
      if (ch === '\\') {
        i++
        continue
      }
      if (ch === inQuote) inQuote = null
      continue
    }
    if (ch === '"' || ch === "'") {
      inQuote = ch
      continue
    }
    if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth === 0) return raw.slice(start, i + 1)
    }
  }
  return null
}

function parseJsObjectLiteral(source) {
  let index = 0

  function skipWs() {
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

  function parseString() {
    const quote = source[index++]
    let out = ''
    while (index < source.length) {
      const ch = source[index++]
      if (ch === '\\') {
        const next = source[index++]
        out +=
          next === 'n' ? '\n' : next === 'r' ? '\r' : next === 't' ? '\t' : next
        continue
      }
      if (ch === quote) return out
      out += ch
    }
    throw new Error('Unterminated string')
  }

  function parseIdent() {
    const start = index
    while (index < source.length && /[A-Za-z0-9_$]/.test(source[index])) {
      index++
    }
    return source.slice(start, index)
  }

  function parseValue() {
    skipWs()
    const ch = source[index]
    if (ch === '"' || ch === "'") return parseString()
    if (ch === '[') {
      index++
      const arr = []
      while (index < source.length) {
        skipWs()
        if (source[index] === ']') {
          index++
          return arr
        }
        arr.push(parseValue())
        skipWs()
        if (source[index] === ',') index++
      }
      throw new Error('Unterminated array')
    }
    if (ch === '{') return parseObj()
    if (ch === '-' || (ch >= '0' && ch <= '9')) {
      const start = index++
      while (index < source.length && /[0-9.]/.test(source[index])) index++
      return Number(source.slice(start, index))
    }
    const ident = parseIdent()
    if (ident === 'true') return true
    if (ident === 'false') return false
    if (ident === 'null') return null
    throw new Error(`Unexpected token: ${ident || ch}`)
  }

  function parseObj() {
    index++
    const obj = {}
    while (index < source.length) {
      skipWs()
      if (source[index] === '}') {
        index++
        return obj
      }
      const key =
        source[index] === '"' || source[index] === "'"
          ? parseString()
          : parseIdent()
      skipWs()
      if (source[index] !== ':') throw new Error(`Expected ":" after ${key}`)
      index++
      obj[key] = parseValue()
      skipWs()
      if (source[index] === ',') index++
    }
    throw new Error('Unterminated object')
  }

  skipWs()
  return parseObj()
}

async function generateIndex() {
  const paths = await globby([
    'src/app/articles/**/*.mdx',
    'src/app/life/**/*.mdx',
  ])

  const index = []
  for (const file of paths) {
    const raw = fs.readFileSync(file, 'utf8')
    const objectSource = extractArticleObjectSource(raw)
    if (!objectSource) {
      console.warn(`⚠️ No "export const article" found in ${file}`)
      continue
    }

    let article
    try {
      article = parseJsObjectLiteral(objectSource)
    } catch (err) {
      console.error('❌ Failed to parse article in', file, err)
      continue
    }

    if (article.private === true) {
      continue
    }

    index.push({
      ...article,
      slug: file.replace('src/app/', '').replace(/(\/page)?\.mdx$/, ''),
      category: file.split('/')[2],
    })
  }

  index.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  if (!fs.existsSync('public')) {
    fs.mkdirSync('public')
  }

  fs.writeFileSync('public/searchIndex.json', JSON.stringify(index))
}

generateIndex()
