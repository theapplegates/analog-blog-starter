"use client"

import Image, { getImageProps, type ImageProps } from "next/image"
import { type Ref, useState } from "react"

const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const origin = process.env.NEXT_PUBLIC_IMAGE_ORIGIN

export function ResponsiveImage(props: ImageProps & { ref?: Ref<HTMLImageElement> }) {
  const { src, priority, ref, ...rest } = props
  const [failed, setFailed] = useState<string>()

  if (
    !cloud ||
    !origin ||
    typeof src !== "string" ||
    failed === src ||
    props.unoptimized ||
    /^(data:|blob:)|\.svg([?#]|$)/i.test(src)
  ) {
    return <Image {...props} />
  }

  // Fetch from the public original, never from Next's optimization endpoint.
  const original = new URL(src, origin)
  original.hash = ""
  const url = original.href.replaceAll(",", "%2C").replaceAll("?", "%3F")
  function variant(format: "jxl" | "avif" | "webp") {
    return getImageProps({
      ...rest,
      src: original.href,
      loading: priority ? "eager" : rest.loading,
      fetchPriority: priority ? "high" : rest.fetchPriority,
      loader: ({ width }) =>
        `https://res.cloudinary.com/${cloud}/image/fetch/f_${format},c_limit,w_${width},q_auto/${url}`,
    }).props
  }

  return (
    <picture className="contents">
      {(["jxl", "avif"] as const).map((format) => (
        <source
          key={format}
          type={`image/${format}`}
          sizes={rest.sizes}
          srcSet={variant(format).srcSet}
        />
      ))}
      {/* A new post may not be reachable at the public origin during previews. */}
      <img {...variant("webp")} alt={rest.alt} ref={ref} onError={() => setFailed(src)} />
    </picture>
  )
}
