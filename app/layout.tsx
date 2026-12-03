import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppProvider } from '@/lib/store';

export const metadata: Metadata = {
  title: { default: 'LetraGo — Learn Spanish. One lesson at a time.', template: '%s · LetraGo' },
  description:
    'LetraGo is a complete interactive Spanish-learning platform: alphabet mastery, bite-size lessons, quizzes, flashcards, a searchable dictionary, listening & speaking practice — with real progress tracking.',
  keywords: ['learn Spanish', 'Spanish course', 'Spanish alphabet', 'language learning', 'LetraGo'],
  openGraph: {
    title: 'LetraGo — Learn Spanish. One lesson at a time.',
    description: 'From the alphabet to real conversations — the friendly way to learn Spanish.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FDF6EC' },
    { media: '(prefers-color-scheme: dark)', color: '#0F2340' },
  ],
};

const themeInit = `(function(){try{var t=localStorage.getItem('letrago.theme');var d=false;if(t){d=JSON.parse(t)==='dark';}else{d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;}document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;0,800;0,900;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-cream-100 text-navy-900 dark:bg-navy-950 dark:text-cream-100 antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
