import fs from 'node:fs'
import path from 'node:path'
import { SITE_AUTHOR, SITE_NAME } from '@/lib/site'
import sharp from 'sharp'

export async function GET() {
  const width = 1200
  const height = 630

  const avatarPath = path.join(process.cwd(), 'src', 'images', 'avatar.jpg')
  const circleMask = Buffer.from(
    '<svg width="72" height="72"><circle cx="36" cy="36" r="36" fill="#fff"/></svg>',
  )
  const avatarCircle = await sharp(fs.readFileSync(avatarPath))
    .resize(72, 72, { fit: 'cover' })
    .composite([{ input: circleMask, blend: 'dest-in' }])
    .png()
    .toBuffer()

  const cardSvg = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#09090b" />
      <stop offset="65%" stop-color="#18181b" />
      <stop offset="100%" stop-color="#115e59" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)" />
  <circle cx="108" cy="108" r="38" fill="none" stroke="#2dd4bf" stroke-opacity="0.55" stroke-width="2" />
  <text x="168" y="118" fill="#2dd4bf" font-family="sans-serif" font-size="30" font-weight="600">${SITE_NAME}</text>
  <text x="330" y="118" fill="#52525b" font-family="sans-serif" font-size="30">|</text>
  <text x="358" y="118" fill="#a1a1aa" font-family="sans-serif" font-size="28">xutingzhou.me</text>
  <text x="72" y="300" fill="#fafafa" font-family="sans-serif" font-size="74" font-weight="700">${SITE_AUTHOR.name}</text>
  <text x="72" y="370" fill="#d4d4d8" font-family="sans-serif" font-size="32">Software developer sharing notes on programming,</text>
  <text x="72" y="418" fill="#d4d4d8" font-family="sans-serif" font-size="32">technology, projects, and life.</text>
  <text x="72" y="556" fill="#a1a1aa" font-family="sans-serif" font-size="24">Articles / Projects / Life</text>
  <text x="1128" y="556" text-anchor="end" fill="#a1a1aa" font-family="sans-serif" font-size="24">${SITE_AUTHOR.email}</text>
</svg>`)

  const png = await sharp(cardSvg)
    .composite([{ input: avatarCircle, left: 72, top: 72 }])
    .png()
    .toBuffer()

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
    },
  })
}
