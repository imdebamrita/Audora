import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  async rewrites() {
    return [
      {
        source: "/static/:path*",
        destination: "http://tts-service:8000/static/:path*", // Proxy to TTS service
      },
    ];
  },
};

export default nextConfig;
