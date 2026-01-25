import Link from "next/link";
import {
  ArrowRight,
  Upload,
  Link as LinkIcon,
  GitCompare,
  AlertTriangle,
  FileCode,
  Bell,
  CheckCircle,
} from "lucide-react";

export const metadata = {
  title: "How It Works - Avanamy",
  description:
    "Learn how Avanamy detects breaking API changes and shows you exactly which code will break before production.",
};

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-50/50 via-blue-50/30 to-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              How Avanamy works
            </h1>
            <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">
              From &ldquo;I hope nothing breaks&rdquo; to &ldquo;I know exactly what
              breaks&rdquo; - here&apos;s how Avanamy gives you complete visibility
              into your API dependencies.
            </p>
          </div>
        </div>
      </section>

      {/* Step 1: Connect */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-avanamy-purple/90 font-mono font-semibold text-xs uppercase tracking-[0.2em] mb-4">
                <span className="w-8 h-8 rounded-full bg-avanamy-purple text-white flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Connect Your APIs
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Upload a spec or poll a live API
              </h2>
              <p className="text-slate-600 mb-5 leading-relaxed text-sm md:text-base">
                There are two ways to get your API specs into Avanamy. Choose what
                works best for your workflow:
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100/80 border border-slate-200/80 flex items-center justify-center flex-shrink-0">
                    <Upload className="h-5 w-5 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Manual upload</h3>
                    <p className="text-sm text-slate-600">
                      Upload OpenAPI (Swagger) specs in JSON or YAML format. Great
                      for internal APIs or one-time imports.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100/80 border border-slate-200/80 flex items-center justify-center flex-shrink-0">
                    <LinkIcon className="h-5 w-5 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Automatic polling
                    </h3>
                    <p className="text-sm text-slate-600">
                      Point us at a URL and we&apos;ll poll it automatically.
                      Supports authenticated endpoints (API keys, bearer tokens,
                      basic auth).
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-xl p-6 font-mono text-sm border border-slate-700 shadow-xl">
              <div className="flex items-center gap-2 text-slate-400 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm" />
                <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm" />
              </div>
              <pre className="text-slate-300 overflow-x-auto">
                <code>{`# Automatic polling configuration
{
  "name": "Stripe API",
  "spec_url": "https://api.stripe.com/openapi.json",
  "poll_interval": "1h",
  "auth": {
    "type": "bearer",
    "token": "sk_live_..."
  }
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Step 2: Detect */}
      <section className="py-16 md:py-20 border-b border-slate-200/70 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1 bg-white rounded-xl border border-slate-200 p-5 shadow-md">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-br from-red-50 to-red-50/50 border border-red-200 shadow-sm">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-900 text-sm">
                      Breaking Change
                    </p>
                    <p className="text-red-700 text-sm">
                      DELETE /v1/charges endpoint removed
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-br from-red-50 to-red-50/50 border border-red-200 shadow-sm">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-900 text-sm">
                      Breaking Change
                    </p>
                    <p className="text-red-700 text-sm">
                      Required field &apos;payment_method&apos; added to POST /v1/payments
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-br from-amber-50 to-yellow-50/50 border border-amber-200 shadow-sm">
                  <GitCompare className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-900 text-sm">
                      Non-Breaking Change
                    </p>
                    <p className="text-amber-700 text-sm">
                      Optional field &apos;metadata&apos; added to response
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-avanamy-purple/90 font-mono font-semibold text-xs uppercase tracking-[0.2em] mb-4">
                <span className="w-8 h-8 rounded-full bg-avanamy-purple text-white flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Detect Changes
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Know exactly what changed
              </h2>
              <p className="text-slate-600 mb-5 leading-relaxed text-sm md:text-base">
                When an API spec changes, Avanamy automatically detects and
                classifies every difference:
              </p>
              <ul className="space-y-3">
                {[
                  "Breaking changes that will cause failures",
                  "Non-breaking changes that are safe to ignore",
                  "Deprecations that need future attention",
                  "AI-generated summaries explaining the impact",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-avanamy-green flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Step 3: Analyze */}
      <section className="py-16 md:py-20 border-b border-slate-200/70 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-avanamy-purple/90 font-mono font-semibold text-xs uppercase tracking-[0.2em] mb-4">
                <span className="w-8 h-8 rounded-full bg-avanamy-purple text-white flex items-center justify-center text-sm font-bold">
                  3
                </span>
                Analyze Impact
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                See exactly which code breaks
              </h2>
              <p className="text-slate-600 mb-5 leading-relaxed text-sm md:text-base">
                This is where Avanamy is different. We don&apos;t just tell you
                something changed - we scan your connected repositories and show
                you exactly what&apos;s affected:
              </p>
              <ul className="space-y-3">
                {[
                  "Which repositories use the changed endpoints",
                  "Which files contain the affected code",
                  "Exact line numbers where the calls are made",
                  "Code context so you can assess severity",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-avanamy-green flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-md">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-900 mb-4">
                <FileCode className="h-4 w-4" />
                Impact Analysis
              </div>
              <div className="space-y-4">
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <span className="font-mono text-slate-600">
                      payments-service
                    </span>
                    <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded">
                      2 affected
                    </span>
                  </div>
                  <div className="space-y-2 text-sm font-mono">
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="text-slate-400">{'->'}</span>
                      <span>src/billing.ts</span>
                      <span className="text-slate-400">line 245</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="text-slate-400">{'->'}</span>
                      <span>src/refunds.ts</span>
                      <span className="text-slate-400">line 89</span>
                    </div>
                  </div>
                </div>
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <span className="font-mono text-slate-600">
                      checkout-frontend
                    </span>
                    <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded">
                      1 affected
                    </span>
                  </div>
                  <div className="space-y-2 text-sm font-mono">
                    <div className="flex items-center gap-2 text-slate-700">
                      <span className="text-slate-400">{'->'}</span>
                      <span>lib/api/charges.ts</span>
                      <span className="text-slate-400">line 34</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 4: Alert */}
      <section className="py-16 md:py-20 border-b border-slate-200/70 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1 bg-white rounded-xl border border-slate-200 p-5 shadow-md">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-200 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-avanamy-purple to-avanamy-purple-dark flex items-center justify-center shadow-sm">
                  <Bell className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Avanamy Alert</p>
                  <p className="text-sm text-slate-500">2 minutes ago</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <p className="font-medium text-slate-900">
                  ALERT Breaking change detected in Stripe API
                </p>
                <p className="text-slate-600">
                  <strong>Change:</strong> DELETE /v1/charges removed
                </p>
                <p className="text-slate-600">
                  <strong>Impact:</strong> 3 files in 2 repositories
                </p>
                <div className="pt-3 border-t border-slate-200/70">
                  <a href="#" className="text-avanamy-purple font-medium">
                    View full impact analysis {'->'}
                  </a>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-avanamy-purple/90 font-mono font-semibold text-xs uppercase tracking-[0.2em] mb-4">
                <span className="w-8 h-8 rounded-full bg-avanamy-purple text-white flex items-center justify-center text-sm font-bold">
                  4
                </span>
                Alert Before Prod
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Know immediately, not after the fact
              </h2>
              <p className="text-slate-600 mb-5 leading-relaxed text-sm md:text-base">
                Get notified the moment a breaking change is detected - not when
                your users start complaining or your on-call gets paged:
              </p>
              <ul className="space-y-3">
                {[
                  "Email notifications for critical changes",
                  "Slack integration for team visibility",
                  "Webhook support for custom workflows",
                  "Alert history and audit trail",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-avanamy-green flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Ready to stop guessing?
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
            Join the beta and get complete visibility into how API changes affect
            your codebase.
          </p>
          <div className="mt-8">
            <Link href="/request-beta" className="btn-primary text-base px-7 py-3">
              Request Beta Access
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
