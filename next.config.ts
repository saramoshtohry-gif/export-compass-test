import type { NextConfig } from 'next';

/** Set only for the test site on GitHub Pages: the folder it lives in, such as "/export-compass". */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

const nextConfig: NextConfig = basePath
  ? // Fixed files, no server. Cache Components cannot be exported yet (Next.js 16.5).
    { output: 'export', trailingSlash: true, basePath, distDir: 'out/site' }
  : { cacheComponents: true, partialPrefetching: true };

export default nextConfig;
