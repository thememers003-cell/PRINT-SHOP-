import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Print Bro — SaaS Product by RiseUp Solutions | printbro.riseupsolutions.in',
  description: 'Print Bro (printbro.riseupsolutions.in) is a cloud SaaS product by RiseUp Solutions for Xerox & print shops. Upload documents, preview in real-time, pay via UPI, and track your prints.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}

