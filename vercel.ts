// Programmatic Vercel configuration: set RENDER_BACKEND_URL in Vercel.
const backend = process.env.RENDER_BACKEND_URL;
if (!backend) throw new Error('Set RENDER_BACKEND_URL in Vercel project environment variables.');
const origin = new URL(backend);
if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash || !origin.hostname.endsWith('.onrender.com')) {
  throw new Error('RENDER_BACKEND_URL must be the HTTPS origin of the Render web service.');
}
export const config = {
  framework: null,
  installCommand: 'npm ci --include=dev',
  buildCommand: 'node deploy/build-vercel.mjs',
  outputDirectory: 'vercel-dist',
  redirects: [{ source: '/', destination: '/html/login.html', permanent: false }],
  rewrites: [{ source: '/api/:path*', destination: origin.origin + '/api/:path*' }]
};
