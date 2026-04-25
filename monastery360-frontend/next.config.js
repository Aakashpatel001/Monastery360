const runtimeCaching = require('./cache');

const withPWA = (() => {
  try {
    return require('next-pwa')({
      dest: 'public',
      register: true,
      skipWaiting: true,
      disable: false, // Enable in dev for testing
      runtimeCaching,
    });
  } catch (e) {
    console.warn('next-pwa not found, PWA features disabled');
    return (config) => config;
  }
})();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Allow images from external domains
  images: {
    domains: ['localhost', 'images.unsplash.com', 'ui-avatars.com'],
  },

  // Webpack configuration for handling external dependencies
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

module.exports = withPWA(nextConfig);
