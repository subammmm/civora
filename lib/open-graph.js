import { scholarships, countryCount } from '../app/scholarships/scholarships-data';

// Site-wide link preview. './' resolves against each page's own path.
export const openGraph = {
  type: 'website',
  locale: 'en_US',
  url: './',
  siteName: 'Civora',
  title: 'Civora — Find Your Path to Studying Abroad',
  description: `Discover verified international scholarships curated for Nepali students. ${scholarships.length} scholarships from ${countryCount}+ countries.`,
  images: [{
    url: '/assets/og-image.jpg',
    width: 1200, height: 630,
    alt: 'Civora — Scholarships for Nepali Students',
  }],
};

// The same preview with a page's own title and description.
export const pageOpenGraph = (title, description) => ({ ...openGraph, title: `${title} | Civora`, description });
