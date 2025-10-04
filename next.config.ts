import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	compiler: {
		removeConsole: `${process.env.NODE_ENV}` === 'production',
	},

	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'lh3.googleusercontent.com',
			},
			{
				protocol: 'https',
				hostname: 'files-exibeat.fra1.digitaloceanspaces.com',
			},
			{
				protocol: 'https',
				hostname: 'prod-files-exibeat.fra1.digitaloceanspaces.com',
			},
		],
		minimumCacheTTL: 60,
		dangerouslyAllowSVG: true,
		contentDispositionType: 'attachment',
		contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
	},
	async redirects() {
		return [
			{
				source: '/home',
				destination: '/',
				permanent: true,
			},
			{
				source: '/index.php',
				destination: '/',
				permanent: true,
			},
		]
	},
	generateEtags: false,
	compress: true,
	async headers() {
		return [
			{
				source: '/_next/data/(.*).json',
				headers: [{ key: 'Cache-Control', value: 'no-store' }],
			},
			{
				source: '/_next/static/(.*)',
				headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
			},
			{
				source: '/static/(.*)',
				headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
			},
			{
				source: '/api/tracks/:id/download',
				headers: [{ key: 'Cache-Control', value: 'no-cache' }],
			},
			{
				source: '/_next/image(.*)',
				headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
			},
			{
				source: '/',
				headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
			},
		]
	},
}

export default nextConfig
