import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import CookieManager from '@/components/cookies/CookieManager';
import VisitorTracker from '@/components/analytics/VisitorTracker';
import DynamicThemeColor from '@/components/DynamicThemeColor';
import ScrollRestorationManager from '@/components/navigation/ScrollRestorationManager';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/seo/schema';

const dmSans = localFont({
  src: './fonts/dm-sans-latin.woff2',
  variable: '--font-dm-sans',
  weight: '400 800',
  style: 'normal',
  display: 'swap',
  preload: true,
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  variable: '--font-inter',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  preload: true,
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-500-latin.woff2',
  variable: '--font-jetbrains-mono',
  weight: '500',
  style: 'normal',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: 'SPANYX — Custom Software Development & Enterprise Digital Engineering',
    template: '%s | SPANYX',
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
  generator: 'Next.js',
  keywords: [
    'Custom Software Development',
    'Enterprise ERP Solutions',
    'Custom Web Applications',
    'AI Agents & LLM Workflows',
    'High-Performance Websites',
    'FinTech Platform Development',
    'Digital Transformation Agency India',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SPANYX — Custom Software Development & Enterprise Digital Engineering',
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: 'website',
    images: [
      {
        url: '/span/long1.webp',
        width: 1200,
        height: 630,
        alt: 'SPANYX — Custom Software Development & Enterprise Digital Engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPANYX — Custom Software Development & Enterprise Digital Engineering',
    description: SITE_CONFIG.description,
    images: ['/span/long1.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/span/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/span/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/span/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="default"
        />
        <JsonLd schema={[buildOrganizationSchema(), buildWebSiteSchema()]} />
      </head>
      <body suppressHydrationWarning>
        <DynamicThemeColor />
        {children}
        <ScrollRestorationManager />
        <CookieManager />
        <VisitorTracker />
      </body>
    </html>
  );
}

