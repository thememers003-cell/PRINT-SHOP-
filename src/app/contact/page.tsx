import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Mail, Phone, Globe, ShieldCheck, MessageSquare } from 'lucide-react';
import { PrintBroLogo } from '@/components/brand/PrintBroLogo';

export const metadata: Metadata = {
  title: 'Contact Us | Print Bro — RiseUp Solutions',
  description:
    'Contact GANGALA MANISH KUMAR and RiseUp Solutions for Print Bro (printbro.riseupsolutions.in) SaaS onboarding, shop setup, and support.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <header className="border-b bg-white/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <PrintBroLogo size="sm" showTagline />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 space-y-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-8">
          <div className="border-b border-slate-100 pb-6 space-y-2">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SaaS Product by RiseUp Solutions</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
              Contact Us
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Need help onboarding your Xerox shop to <strong>Print Bro</strong> (printbro.riseupsolutions.in) or setting up the Windows Print Agent? Reach out directly below.
            </p>
          </div>

          {/* Primary Contact Card */}
          <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Installation, Onboarding &amp; Serve PRO
              </span>
              <h2 className="text-xl sm:text-2xl font-black">
                GANGALA MANISH KUMAR
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Lead Technical &amp; Solutions Advisor — RiseUp Solutions
              </p>
              <div className="pt-2 space-y-1.5 text-sm">
                <a
                  href="mailto:gangalamanishkumar@gmail.com"
                  className="flex items-center space-x-2 text-slate-200 hover:text-emerald-300 transition"
                >
                  <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>gangalamanishkumar@gmail.com</span>
                </a>
                <a
                  href="mailto:info@riseupsolutions.in"
                  className="flex items-center space-x-2 text-slate-200 hover:text-blue-300 transition"
                >
                  <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>info@riseupsolutions.in</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:min-w-[200px]">
              <a
                href="tel:+919989876985"
                className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition"
              >
                <Phone className="w-4 h-4" />
                <span>+91 99898 76985</span>
              </a>
              <a
                href="https://wa.me/919989876985"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>

          {/* Official Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                General Information &amp; Support
              </span>
              <a
                href="mailto:info@riseupsolutions.in"
                className="flex items-center space-x-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition"
              >
                <Mail className="w-4 h-4 text-blue-600" />
                <span>info@riseupsolutions.in</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Parent Company Website
              </span>
              <a
                href="https://riseupsolutions.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition"
              >
                <Globe className="w-4 h-4 text-blue-600" />
                <span>riseupsolutions.in</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t bg-white py-6 px-4 text-center text-xs text-slate-500 space-y-1">
        <p>© 2026 Print Bro (printbro.riseupsolutions.in) • A SaaS Product by RiseUp Solutions.</p>
        <p>
          <Link href="/terms" className="text-blue-600 font-semibold hover:underline">
            Terms &amp; Conditions →
          </Link>
        </p>
      </footer>
    </div>
  );
}
