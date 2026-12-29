import type { NextConfig } from "next";

// Trình duyệt chỉ gọi /api trên cùng địa chỉ, Next.js chuyển tiếp sang server.
// Nhờ vậy không vướng CORS và cookie đăng nhập sau này. Giá trị được chốt lúc build.
const serverUrl = process.env.SERVER_URL || "http://localhost:4000";

const nextConfig: NextConfig = {
  // Chỉ bật trong devcontainer, xem .devcontainer/docker-compose.yml
  ...(process.env.THEO_DOI_BANG_QUET ? { watchOptions: { pollIntervalMs: 1000 } } : {}),
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${serverUrl}/api/:path*` }];
  },
};

export default nextConfig;
