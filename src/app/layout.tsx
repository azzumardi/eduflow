import type { Metadata } from 'next';
import { Provider } from '@/lib/trpc/Provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'EduFlow LMS',
  description: 'Learning Management System - Kursus Online Terdepan',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
