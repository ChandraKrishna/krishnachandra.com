import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { siteMetadata } from '@/content/siteMetadata';
import { projects } from '@/content/projects';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteMetadata.url).replace(/\/+$/, '');
const faviconUrl = '/favicon-96x96.png';
const analyticsId = process.env.PUBLIC_ANALYTICS_ID?.trim();
const heatometer = projects.find((project) => project.slug === 'heatometer');
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Krishna Chandra',
      url: siteUrl,
      image: `${siteUrl}/icon-512.png`,
      jobTitle: 'Performance Engineering Leader and Android App Developer',
      sameAs: ['https://www.linkedin.com/in/krishnachandraofficial/'],
      knowsAbout: ['Performance engineering', 'Load and scalability testing', 'JMeter', 'LoadRunner', 'Observability', 'Android app development'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#professional-services`,
      name: 'Krishna Chandra Design and Digital Services',
      url: siteUrl,
      description: siteMetadata.description,
      areaServed: 'India',
      provider: { '@id': `${siteUrl}/#person` },
      serviceType: ['Performance engineering', 'Website creation', 'Android app development', 'Brand and packaging design'],
    },
    ...(heatometer?.websiteUrl ? [{
      '@type': 'SoftwareApplication',
      '@id': `${heatometer.websiteUrl}#app`,
      name: 'HeatoMeter',
      applicationCategory: 'Tools',
      operatingSystem: 'Android 7.0+',
      description: heatometer.summary,
      url: heatometer.websiteUrl,
      downloadUrl: heatometer.storeUrl,
      image: heatometer.image ? `${siteUrl}${heatometer.image}` : undefined,
      author: { '@id': `${siteUrl}/#person` },
    }] : []),
  ],
};

export const metadata: Metadata = {
  title: { default: siteMetadata.title, template: '%s | Krishna Chandra' },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  metadataBase: new URL(siteUrl),
  applicationName: 'Krishna Chandra Portfolio',
  authors: [{ name: 'Krishna Chandra', url: siteMetadata.url }],
  creator: 'Krishna Chandra',
  publisher: 'Krishna Chandra',
  category: 'Professional services',
  robots: { index: true, follow: true },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: faviconUrl, type: 'image/png', sizes: '96x96' }],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Krishna Chandra',
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [{ url: '/icon-512.png', width: 512, height: 512, alt: 'Krishna Chandra portfolio' }],
  },
  twitter: { card: 'summary_large_image', title: siteMetadata.title, description: siteMetadata.description, images: ['/icon-512.png'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Header/><main id="main" className="mx-auto max-w-6xl px-5">{children}</main><Footer/></ThemeProvider><GoogleAnalytics measurementId={analyticsId}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></body></html>;
}
