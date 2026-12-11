import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 기존 /portfolio 주소 → /workroom 으로 이동
  async redirects() {
    return [
      { source: "/portfolio", destination: "/workroom", permanent: true },
      { source: "/portfolio/:id", destination: "/workroom/:id", permanent: true },
    ];
  },
};

export default nextConfig;
