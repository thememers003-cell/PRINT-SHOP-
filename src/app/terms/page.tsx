import Link from 'next/link';
import { ArrowLeft, ShieldCheck, CreditCard, Store, FileText, Phone, Mail } from 'lucide-react';
import { PrintBroLogo } from '@/components/brand/PrintBroLogo';

export default function TermsPage() {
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

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-10 space-y-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-5">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>RiseUp Solutions Product</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Print Bro — Designed for Xerox &amp; Print Shops by <strong>RiseUp Solutions</strong>
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Store className="w-4 h-4 text-blue-600" />
              <span>1. Ownership &amp; Purpose</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Print Bro</strong> is an automated print-shop management and self-service printing platform
              designed specifically for Xerox and digital print shops by <strong>RiseUp Solutions</strong>.
              Print Bro operates as a software product under <strong>RiseUp Solutions</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-emerald-600" />
              <span>2. Payments &amp; Shop Settlements</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All online customer print payments made through the platform are handled and processed by{' '}
              <strong>RiseUp Solutions</strong>. Platform service/commission charges apply as per the shop&apos;s
              onboarding agreement, and net shop earnings are settled directly to the respective Xerox shop
              owners through periodic settlements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-purple-600" />
              <span>3. Document Uploads &amp; Usage</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Documents uploaded by customers (PDF, DOCX, JPG, PNG) are used strictly for previewing,
              pricing calculation, and fulfilling the print job at the selected shop. Shop owners are
              responsible for physical paper quality, hardware maintenance, and timely counter pickup.
            </p>
          </section>

          <section className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Contact Us &amp; Serve PRO Support
              </span>
              <p className="text-sm font-bold">
                RiseUp Solutions — GANGALA MANISH KUMAR
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                <a href="mailto:gangalamanishkumar@gmail.com" className="inline-flex items-center space-x-1 hover:text-emerald-300 transition">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>gangalamanishkumar@gmail.com</span>
                </a>
                <a href="mailto:info@riseupsolutions.in" className="inline-flex items-center space-x-1 hover:text-blue-300 transition">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>info@riseupsolutions.in</span>
                </a>
              </div>
            </div>
            <a
              href="tel:+919989876985"
              className="inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition flex-shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: 9989876985</span>
            </a>
          </section>
        </div>
      </main>

      <footer className="border-t bg-white py-6 text-center text-xs text-slate-500">
        <p>© 2026 Print Bro • A Product Under RiseUp Solutions.</p>
      </footer>
    </div>
  );
}
