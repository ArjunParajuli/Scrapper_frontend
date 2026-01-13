import './globals.css';
import Providers from './providers';
import { RecentlyViewed } from '@/components/RecentlyViewed';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
          <footer className="p-6 border-t">
            <RecentlyViewed />
          </footer>
        </Providers>
      </body>
    </html>
  );
}

