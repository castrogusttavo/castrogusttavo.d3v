import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75, 100],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/**",
      },
      { protocol: "https", hostname: "nexopm.com", pathname: "/**" },
      { protocol: "https", hostname: "adapt.works", pathname: "/**" },
      {
        protocol: "https",
        hostname: "www.stratustelecom.com.br",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "homologacao.stratustelecom.com.br",
        pathname: "/**",
      },
    ],
  },
};

// Com o Turbopack, o plugin vai pelo nome: funções não chegam ao compilador.
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
});

export default withMDX(nextConfig);
