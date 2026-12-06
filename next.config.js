/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  webpack: (config, { isServer }) => {
    // @imgly/background-removal 是可选依赖（隐私模式浏览器端抠图），
    // 没装时用服务端抠图降级。webpack 打包时忽略这个模块。
    config.resolve.fallback = {
      ...config.resolve.fallback,
      "@imgly/background-removal": false,
    };
    return config;
  },
};

module.exports = nextConfig;
