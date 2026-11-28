export function YouTubeLite({ videoId }: { videoId: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl">
      <iframe
        className="absolute top-0 left-0 h-full w-full border-0"
        src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?modestbranding=1&rel=0`}
        title="YouTube video player"
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  )
}
