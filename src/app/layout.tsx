'use client';

import "./globals.css";
import { usePathname } from 'next/navigation';
import AppLayout from '@/components/layout/AppLayout';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <html lang="en">
      <body className="antialiased">
        {isLoginPage ? children : <AppLayout>{children}</AppLayout>}
      </body>
    </html>
  );
}
