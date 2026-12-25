import './globals.css';
import Link from 'next/link';
import Script from 'next/script';
import { Hind, Khand } from 'next/font/google';
import Ridge from './components/Ridge';
import FormspreeForm from './components/FormspreeForm';
import { scholarships, countryCount } from './scholarships/scholarships-data';
import { openGraph } from '../lib/open-graph';
import { SITE_HOST, SITE_URL } from '../lib/site';

// Drawn as a pair for Latin and Devanagari: Khand for headings and calendar numerals, Hind for text.
const khand = Khand({ weight: ['500', '700'], subsets: ['latin', 'devanagari'], display: 'swap', variable: '--font-khand' });
const hind = Hind({ weight: ['400', '600'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-hind' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Civora – Find Your Path to Studying Abroad',
    template: '%s | Civora',
  },
  description:
    `Discover verified international scholarships curated for Nepali students. Browse ${scholarships.length} scholarships from ${countryCount}+ countries with direct links to official application portals.`,
  keywords: [
    'nepal scholarships',
    'nepali students abroad',
    'international scholarships nepal',
    'fully funded scholarships',
    'study abroad nepal',
    'scholarship database nepal',
    'graduate scholarships',
    'undergraduate scholarships',
    'scholarship deadlines 2026',
    'scholarship deadlines 2027',
  ],
  authors: [{ name: 'Civora' }],
  creator: 'Civora',
  publisher: 'Civora',
  robots: { index: true, follow: true },
  icons: { icon: '/assets/favicon.svg' },
  manifest: '/manifest.webmanifest',
  openGraph,
  twitter: {
    card: 'summary_large_image',
    site: '@civora',
    title: 'Civora — Find Your Path to Studying Abroad',
    description: 'Discover verified international scholarships curated for Nepali students.',
    images: ['/assets/og-image.jpg'],
  },
  // './' resolves against each page's own path, so every page is its own canonical.
  alternates: { canonical: './', types: { 'application/atom+xml': '/feed.xml' } },
};

export const viewport = {
  themeColor: '#C4122F',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${khand.variable} ${hind.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Civora',
              description: 'A scholarship discovery platform for Nepali students',
              url: SITE_URL,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${SITE_URL}/scholarships?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
              publisher: {
                '@type': 'Organization',
                name: 'Civora',
                url: SITE_URL,
              },
            }),
          }}
        />
      </head>
      <body>
        <div id="wrapper">
          <a href="#main-content" className="skip-to-content">Skip to content</a>
          <Header />
          {/* pages render their own <main>; a second one here nested landmarks */}
          <div id="main-content">{children}</div>
          <Footer />
        </div>

        {/* Production site only: no analytics from localhost or preview deployments. */}
        {process.env.NODE_ENV === 'production' && <Script id="google-analytics" strategy="afterInteractive">
          {`
            const GA_MEASUREMENT_ID = 'G-3FRBDLWLW0';
            if (location.hostname === ${JSON.stringify(SITE_HOST)}) {
              const script = document.createElement('script');
              script.async = true;
              script.src = \`https://www.googletagmanager.com/gtag/js?id=\${GA_MEASUREMENT_ID}\`;
              document.head.appendChild(script);
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', GA_MEASUREMENT_ID, {
                'anonymize_ip': true,
                'allow_google_signals': false,
                'allow_ad_personalization_signals': false
              });
            }
          `}
        </Script>}
      </body>
    </html>
  );
}

const NAV = [['Scholarships', '/scholarships'], ['Guides', '/resources'], ['About', '/about'], ['Contact', '/contact']];

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link className="brand" href="/" aria-label="Civora home">Civora</Link>
        <nav aria-label="Main navigation">
          {NAV.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  // Newest lastVerified in the data, e.g. "November 2026".
  const newest = scholarships.map((s) => s.lastVerified).filter(Boolean).sort().at(-1);
  const lastChecked = new Date(newest).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || 'xldpregr';

  return (
    <footer className="site-footer">
      <Ridge />
      <div className="container">
        <div className="footer-reminders">
          <div>
            <h2>Never miss a deadline</h2>
            <p>
              <a href={`webcal://${SITE_HOST}/api/scholarships/calendar.ics`}>Add every deadline to your calendar</a>.
              It updates itself. Using Google Calendar? Choose “Add calendar, From URL” and paste{' '}
              <span className="feed-url">https://{SITE_HOST}/api/scholarships/calendar.ics</span>
            </p>
          </div>
          <FormspreeForm className="search-bar" formId={formspreeId} successMessage="You are on the list. Thank you!">
            <input type="email" name="email" placeholder="you@example.com" required aria-label="Email for news from Civora" />
            <button type="submit">Join</button>
          </FormspreeForm>
        </div>
        <nav aria-label="Footer">
          {[...NAV, ['Privacy', '/legal/privacy'], ['Terms', '/legal/terms']].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <p>Civora is free and links only to official sources. Last data check: {lastChecked}. © {new Date().getFullYear()} Civora</p>
      </div>
    </footer>
  );
}
