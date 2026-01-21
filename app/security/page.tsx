import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Lock,
  Key,
  Eye,
  Server,
  FileCheck,
} from "lucide-react";

export const metadata = {
  title: "Security - Avanamy",
  description:
    "How Avanamy keeps your API specs, credentials, and code references secure.",
};

export default function SecurityPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-avanamy-purple/90 font-mono font-semibold text-xs uppercase tracking-[0.2em] mb-4">
              <Shield className="h-4 w-4" />
              Security
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Your data, protected
            </h1>
            <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">
              We understand that API specs and credentials are sensitive. Here&apos;s
              how we keep your data secure.
            </p>
          </div>
        </div>
      </section>

      {/* Security Practices */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Lock,
                title: "Encrypted at rest",
                description:
                  "All API specs, credentials, and metadata are encrypted at rest using AES-256 encryption. Your data is never stored in plaintext.",
              },
              {
                icon: Key,
                title: "Secure credential storage",
                description:
                  "API authentication credentials (keys, tokens, passwords) are stored using industry-standard encryption. We use separate encryption keys per tenant.",
              },
              {
                icon: Eye,
                title: "Least-privilege access",
                description:
                  "Our GitHub integration requests only the minimum permissions needed to scan your repositories. We never write to your repos or access unrelated data.",
              },
              {
                icon: Server,
                title: "Infrastructure security",
                description:
                  "Hosted on AWS with VPC isolation, encrypted connections (TLS 1.3), and regular security updates. All data stays within your region.",
              },
              {
                icon: FileCheck,
                title: "Audit logging",
                description:
                  "Every action in Avanamy is logged with timestamps and user attribution. Know who accessed what, when, and from where.",
              },
              {
                icon: Shield,
                title: "Role-based access control",
                description:
                  "Fine-grained permissions let you control who can view specs, manage integrations, or configure alerts. Owner, Admin, Developer, and Viewer roles.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-slate-200/80 bg-slate-50/70"
              >
                <div className="w-10 h-10 rounded-lg bg-avanamy-purple/10 flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-avanamy-purple" />
                </div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Handling */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
              What data we collect
            </h2>
            <div className="space-y-5">
              <div className="bg-white/90 rounded-xl border border-slate-200/80 p-5">
                <h3 className="font-semibold text-slate-900 mb-2">
                  API specifications
                </h3>
                <p className="text-slate-600 text-sm">
                  The OpenAPI specs you upload or that we poll from external URLs.
                  These are versioned and stored to enable change detection and
                  diff generation.
                </p>
              </div>
              <div className="bg-white/90 rounded-xl border border-slate-200/80 p-5">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Code references
                </h3>
                <p className="text-slate-600 text-sm">
                  When scanning repositories, we store file paths, line numbers,
                  and small code snippets (context around API calls). We do NOT
                  store your entire codebase.
                </p>
              </div>
              <div className="bg-white/90 rounded-xl border border-slate-200/80 p-5">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Authentication credentials
                </h3>
                <p className="text-slate-600 text-sm">
                  If you configure authenticated polling, we store your API
                  credentials encrypted. These are only used to fetch specs from
                  the URLs you specify.
                </p>
              </div>
              <div className="bg-white/90 rounded-xl border border-slate-200/80 p-5">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Usage and analytics
                </h3>
                <p className="text-slate-600 text-sm">
                  Basic usage metrics (page views, feature usage) to improve the
                  product. No personally identifiable information is shared with
                  third parties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Retention */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
              Data retention
            </h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed">
                We retain your data for as long as your account is active. Version
                history is kept to enable historical diff analysis - this is core
                to Avanamy&apos;s value.
              </p>
              <p className="text-slate-600 leading-relaxed mt-4">
                If you delete your account, all associated data (specs,
                credentials, code references, analysis results) is permanently
                deleted within 30 days.
              </p>
              <p className="text-slate-600 leading-relaxed mt-4">
                You can export your data at any time from the settings page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 md:py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Questions about security?
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
            We&apos;re happy to discuss our security practices in more detail. Reach
            out and we&apos;ll set up a call.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:security@avanamy.com"
              className="btn-primary text-base px-7 py-3 focus-visible:ring-offset-slate-950"
            >
              Contact Security Team
            </a>
            <Link
              href="/request-beta"
              className="inline-flex items-center justify-center px-7 py-3 bg-white/5 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/10 transition-colors text-base focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Request Beta Access
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
