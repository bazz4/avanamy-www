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
  title: "Security — Avanamy",
  description:
    "How Avanamy keeps your API specs, credentials, and code references secure.",
};

export default function SecurityPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-avanamy-purple font-semibold text-sm mb-4">
              <Shield className="h-4 w-4" />
              Security
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
              Your data, protected
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              We understand that API specs and credentials are sensitive. Here&apos;s
              how we keep your data secure.
            </p>
          </div>
        </div>
      </section>

      {/* Security Practices */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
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
                className="p-6 rounded-xl border border-slate-200 bg-white"
              >
                <div className="w-12 h-12 rounded-xl bg-avanamy-purple/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-avanamy-purple" />
                </div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Handling */}
      <section className="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              What data we collect
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900 mb-2">
                  API specifications
                </h3>
                <p className="text-slate-600 text-sm">
                  The OpenAPI specs you upload or that we poll from external URLs.
                  These are versioned and stored to enable change detection and
                  diff generation.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Code references
                </h3>
                <p className="text-slate-600 text-sm">
                  When scanning repositories, we store file paths, line numbers,
                  and small code snippets (context around API calls). We do NOT
                  store your entire codebase.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Authentication credentials
                </h3>
                <p className="text-slate-600 text-sm">
                  If you configure authenticated polling, we store your API
                  credentials encrypted. These are only used to fetch specs from
                  the URLs you specify.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-6">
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
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Data retention
            </h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed">
                We retain your data for as long as your account is active. Version
                history is kept to enable historical diff analysis — this is core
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
      <section className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Questions about security?
          </h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            We&apos;re happy to discuss our security practices in more detail. Reach
            out and we&apos;ll set up a call.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:security@avanamy.com"
              className="btn-primary text-lg px-8 py-4"
            >
              Contact Security Team
            </a>
            <Link
              href="/request-beta"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors text-lg"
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
