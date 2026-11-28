import fs from 'node:fs'
import path from 'node:path'
import { SITE_AUTHOR, SITE_NAME } from '@/lib/site'
import { ImageResponse } from 'next/og'

export const alt = `${SITE_NAME} - ${SITE_AUTHOR.name}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

function getAvatarDataUri(): string {
  const avatarPath = path.join(process.cwd(), 'src', 'images', 'avatar.jpg')
  const buffer = fs.readFileSync(avatarPath)
  return `data:image/jpeg;base64,${buffer.toString('base64')}`
}

export default function OpenGraphImage() {
  const avatarSrc = getAvatarDataUri()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background:
            'linear-gradient(135deg, #09090b 0%, #18181b 65%, #115e59 100%)',
          color: '#fafafa',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            fontSize: '28px',
            fontWeight: 600,
          }}
        >
          <img
            src={avatarSrc}
            alt=""
            width={64}
            height={64}
            style={{
              borderRadius: '9999px',
              objectFit: 'cover',
              border: '2px solid rgba(45, 212, 191, 0.5)',
            }}
          />
          <span style={{ color: '#2dd4bf' }}>{SITE_NAME}</span>
          <span style={{ color: '#52525b' }}>|</span>
          <span style={{ color: '#a1a1aa' }}>xutingzhou.me</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '72px',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
          >
            {SITE_AUTHOR.name}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '32px',
              lineHeight: 1.45,
              color: '#d4d4d8',
              maxWidth: '940px',
            }}
          >
            Software developer sharing notes on programming, technology,
            projects, and life.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '24px',
            color: '#a1a1aa',
          }}
        >
          <span>Articles / Projects / Life</span>
          <span>{SITE_AUTHOR.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
