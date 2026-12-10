/** @type {import('next').NextConfig} */
const basePath = '/seadon-problem'

export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false
}
