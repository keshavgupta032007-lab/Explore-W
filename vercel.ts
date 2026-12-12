export const config = {
  framework: null,
  installCommand: 'npm ci --include=dev',
  buildCommand: 'node deploy/build-vercel.mjs',
  outputDirectory: 'vercel-dist',
  redirects: [{ source: '/', destination: '/html/login.html', permanent: false }],
  rewrites: [{ source: '/api/:path*', destination: 'https://explore-w-backend-m26b.onrender.com/api/:path*' }]
};
