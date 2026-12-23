/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.module.rules.push({ test: /books\.md$/, type: "javascript/auto", loader: new URL("./scripts/books-loader.cjs", import.meta.url).pathname })
    config.module.rules.push({ test: /\.md$/, exclude: /books\.md$/, type: "javascript/auto", loader: new URL("./scripts/content-loader.cjs", import.meta.url).pathname })
    return config
  },
  output: "export",
  images: { unoptimized: true },
  devIndicators: false,
}
export default nextConfig
