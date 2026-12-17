import { type NextConfig } from "next"

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: "paulapplegate-com",
    NEXT_PUBLIC_IMAGE_ORIGIN: "https://analog.paulapplegate.com",
  },
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
    ],
  },
  redirects() {
    return [
      {
        source: "/about",
        destination: "/author/luna-lovegood",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
