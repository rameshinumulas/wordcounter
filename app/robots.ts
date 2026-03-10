import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://yourwordcounter.com/sitemap.xml', // 🔧 REPLACE with your domain
  };
}
