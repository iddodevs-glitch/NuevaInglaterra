'use client'

interface VideoPlayerProps {
  url: string
  title?: string
}

export function VideoPlayer({ url, title }: VideoPlayerProps) {
  // Detect video provider and render accordingly
  const getVideoEmbed = () => {
    if (!url) return null

    // YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/)?.[1]
      if (videoId) {
        return (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title || 'Video player'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        )
      }
    }

    // Vimeo
    if (url.includes('vimeo.com')) {
      const videoId = url.match(/vimeo\.com\/(?:.*\/)?(\d+)/)?.[1]
      if (videoId) {
        return (
          <iframe
            src={`https://player.vimeo.com/video/${videoId}`}
            title={title || 'Video player'}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        )
      }
    }

    // Mux
    if (url.includes('mux.com')) {
      return (
        <video
          src={url}
          controls
          className="w-full h-full"
        >
          Your browser does not support the video tag.
        </video>
      )
    }

    // Cloudflare Stream
    if (url.includes('cloudflarestream.com')) {
      const videoId = url.match(/cloudflarestream\.com\/([^/]+)/)?.[1]
      if (videoId) {
        return (
          <iframe
            src={`https://iframe.videodelivery.net/${videoId}`}
            title={title || 'Video player'}
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
            allowFullScreen
            className="w-full h-full"
          />
        )
      }
    }

    // Generic video URL (MP4, etc.)
    if (url.match(/\.(mp4|webm|ogg)$/i)) {
      return (
        <video
          src={url}
          controls
          className="w-full h-full"
        >
          Your browser does not support the video tag.
        </video>
      )
    }

    // If it's already an embed URL, use it directly
    if (url.includes('embed') || url.includes('iframe')) {
      return (
        <iframe
          src={url}
          title={title || 'Video player'}
          allowFullScreen
          className="w-full h-full"
        />
      )
    }

    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        Unsupported video URL format
      </div>
    )
  }

  return (
    <div className="video-container">
      {getVideoEmbed()}
    </div>
  )
}

