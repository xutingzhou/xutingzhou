export function Bilibili({ videoId }: { videoId: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl">
      <iframe
        className="h-full w-full border-0"
        src={`https://player.bilibili.com/player.html?bvid=${encodeURIComponent(videoId)}&p=1&autoplay=0`}
        title={`Bilibili video ${videoId}`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  )
}
