import bundleAnalyzer from '@next/bundle-analyzer';
import path from 'path'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  trailingSlash: false,
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  transpilePackages: [],

  sassOptions: {
    includePaths: [path.join(process.cwd(), 'src/styles')],
    prependData: `@import "./src/styles/_mantine.scss";`,
  },
}
export default withBundleAnalyzer(nextConfig)