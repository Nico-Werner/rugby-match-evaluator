import type { Metadata } from 'next';
import './globals.css';
import 'firebaseui/dist/firebaseui.css';
import { AppShell } from '@/components/layout/AppShell';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Rugby Match Evaluator',
  description: 'PWA for logging rugby match statistics and timelines.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
