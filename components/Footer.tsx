import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/80">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold text-lg text-slate-900"
            >
              <img src="/avanamy-logo.svg" alt="" width={28} height={28} className="w-7 h-7" />
              Avanamy
            </Link>
            <p className="mt-2 text-sm text-slate-500 max-w-xs">
              API dependency intelligence. Know when changes break your code.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
            <Link
              href="/how-it-works"
              className="text-slate-600 hover:text-avanamy-blue transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/security"
              className="text-slate-600 hover:text-avanamy-blue transition-colors"
            >
              Security
            </Link>
            <Link
              href="/request-beta"
              className="text-slate-600 hover:text-avanamy-blue transition-colors"
            >
              Request Beta
            </Link>
            <a
              href="mailto:hello@avanamy.com"
              className="text-slate-600 hover:text-avanamy-blue transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-slate-300/60 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {currentYear} Avanamy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-avanamy-blue transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-avanamy-blue transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
