export interface ReadingStats {
  words: number
  minutes: number
  isoDuration: string
  label: string
}

const CJK_REGEX = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g
const LATIN_WORD_REGEX = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g

export function getReadingStats(rawMarkdown = ''): ReadingStats {
  const cleaned = rawMarkdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|[\]()-]/g, ' ')

  const cjkCount = (cleaned.match(CJK_REGEX) ?? []).length
  const latinCount = (
    cleaned.replace(CJK_REGEX, ' ').match(LATIN_WORD_REGEX) ?? []
  ).length

  const words = Math.max(1, cjkCount + latinCount)
  // Typical reading speed: ~320 CJK chars/min, ~220 English words/min
  const rawMinutes = cjkCount / 320 + latinCount / 220
  const minutes = Math.max(1, Math.ceil(rawMinutes))

  return {
    words,
    minutes,
    isoDuration: `PT${minutes}M`,
    label: `${minutes} min read`,
  }
}
