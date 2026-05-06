import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Lumina Estate | Real Estate SaaS',
  description: 'Ultra-fast real estate listing and property management platform.',
  icons: {
    icon: 'https://i.ibb.co/pBGTqHnc/file-00000000429871fa92436cd7eab38f9c.png',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased text-slate-900 bg-white" suppressHydrationWarning>{children}</body>
    </html>
  );
}
