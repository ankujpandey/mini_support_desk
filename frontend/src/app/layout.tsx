import type { Metadata } from 'next';
import Providers from './providers';
import './globals.css';


export const metadata: Metadata = {
  title: 'Mini Support Desk',
  description: 'Support ticket management system'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
