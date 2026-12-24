import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import CookieManager from '@/components/cookies/CookieManager';
import VisitorTracker from '@/components/analytics/VisitorTracker';
import DynamicThemeColor from '@/components/DynamicThemeColor';
import ScrollRestorationManager from '@/components/navigation/ScrollRestorationManager';
import ScrollRevealObserver from '@/components/navigation/ScrollRevealObserver';
import ScrollToTopButton from '@/components/navigation/ScrollToTopButton';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/seo/siteConfig';
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/seo/schema';

const satoshi = localFont({
  src: [
    { path: './fonts/Satoshi-Regular.otf', weight: '400', style: 'normal' },
    { path: './fonts/Satoshi-Medium.otf', weight: '500', style: 'normal' },
    { path: './fonts/Satoshi-Bold.otf', weight: '700', style: 'normal' },
    { path: './fonts/Satoshi-Black.otf', weight: '900', style: 'normal' },
  ],
  variable: '--font-satoshi',
  display: 'swap',
  preload: true,
});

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
  preload: false,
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
        url: '/images/hero/long1.webp',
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
    images: ['/images/hero/long1.webp'],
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
      { url: '/icons/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: [{ url: '/favicon.ico' }],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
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
      lang="en-IN"
      className={`${satoshi.variable} ${dmSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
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
        <a href="#main-content" className="spx-skip-link">
          Skip to content
        </a>
        <DynamicThemeColor />
        {children}
        <ScrollRestorationManager />
        <ScrollRevealObserver />
        <ScrollToTopButton />
        <CookieManager />
        <VisitorTracker />
      </body>
    </html>
  );
}

