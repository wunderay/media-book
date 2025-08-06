import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
    
};

module.exports = {
  experimental: {
    serverActions: {
      bodySizeLimit: '1024mb',
    },
  },
}

export default nextConfig;
