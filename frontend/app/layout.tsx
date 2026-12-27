import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import './globals.css';
import CookieManager from '@/components/cookies/CookieManager';
import VisitorTracker from '@/components/analytics/VisitorTracker';
import GoogleTagManagerTracker from '@/components/analytics/GoogleTagManagerTracker';
import { GTM_CONTAINER_ID } from '@/lib/analytics/gtm';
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
    default: 'Custom Software Development Company | SPANYX',
    template: '%s | SPANYX',
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
  generator: 'Next.js',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Custom Software Development Company | SPANYX',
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
        alt: 'SPANYX — Custom Software Development Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development Company | SPANYX',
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
      lang="en"
      className={`${satoshi.variable} ${dmSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="msvalidate.01" content="FA99B2F186074E65EAE541885A9BC784" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="default"
        />
        <JsonLd schema={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <Script id="spanyx-gtm-consent" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
(function(){var d={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted'};
try{var s=localStorage.getItem('spx_consent_preferences');if(s){var p=(JSON.parse(s)||{}).preferences;if(p){d.analytics_storage=p.analytics?'granted':'denied';d.ad_storage=p.marketing?'granted':'denied';d.ad_user_data=p.marketing?'granted':'denied';d.ad_personalization=p.marketing?'granted':'denied';d.functionality_storage=p.functional?'granted':'denied';d.personalization_storage=p.functional?'granted':'denied';}}}catch(e){}
gtag('consent','default',Object.assign({},d,{wait_for_update:500}));})();`}
        </Script>
        <Script id="spanyx-gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');`}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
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
        <GoogleTagManagerTracker />
      </body>
    </html>
  );
}

