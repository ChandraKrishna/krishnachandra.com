import type { Metadata } from 'next';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', title, description, url: path, siteName: 'Krishna Chandra', images: [{ url: '/icon-512.png', width: 512, height: 512, alt: 'Krishna Chandra portfolio' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/icon-512.png'] },
  };
}
