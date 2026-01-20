import Link from "next/link";
import {
  ArrowRight,
  GitCompare,
  Search,
  FileCode,
  Bell,
  Shield,
  Users,
  Lock,
  History,
} from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white -z-10" />
        
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <p className="text-avanamy-purple font-semibold tracking-wide uppercase text-sm mb-4">
              API Dependency Intelligence
            </p>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Catch breaking API changes{" "}
              <span className="text-avanamy-purple">before production does</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Avanamy monitors your API dependencies, detects breaking changes the
              moment they happen, and shows you exactly which files and lines of
              code will break — before your users notice.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/request-beta" className="btn-primary">
                Request Beta Access
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/how-it-works" className="btn-secondary">
                See How It Works
              </Link>
            </div>

            {/* Trust signal */}
            <p className="mt-8 text-sm text-slate-500">
              Built for platform teams, integration engineers, and anyone who&apos;s
              been burned by silent API breakage.
            </p>
          </div>
        </div>
      </section>

      {/* What's Built Section - Credibility Strip */}
      <section className="border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-center text-sm font-medium text-slate-500 uppercase tracking-wide mb-8">
            What Avanamy Does Today
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: GitCompare, label: "OpenAPI diff & version history" },
              { icon: Lock, label: "Authenticated API polling" },
              { icon: Users, label: "Organizations & role-based access" },
              { icon: FileCode, label: "Impact analysis with file/line refs" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-3">
                  <item.icon className="h-5 w-5 text-avanamy-purple" />
                </div>
                <p className="text-sm text-slate-700 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              The problem with API changes
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              You find out an API changed when production breaks. The changelog
              didn&apos;t tell you if <em>your</em> code was affected. Sound familiar?
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                quote: "An API changed — but we didn't know until prod",
                detail: "No one reads changelogs. And changelogs don't tell you which of YOUR endpoints are affected.",
              },
              {
                quote: "We found out during on-call",
                detail: "The first sign of breakage was a 3am alert. The API had changed 2 weeks ago.",
              },
              {
                quote: "We didn't know which services depended on it",
                detail: "12 services, 47 files, 0 visibility into which ones called that endpoint.",
              },
              {
                quote: "Schema changes broke us silently",
                detail: "A required field was added. Our code didn't send it. Silent 400 errors everywhere.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors"
              >
                <p className="font-semibold text-slate-900 text-lg">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-2 text-slate-600 text-sm">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              How Avanamy works
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Four steps from &ldquo;I hope nothing broke&rdquo; to &ldquo;I know exactly
              what breaks.&rdquo;
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Search,
                title: "Connect an API",
                description:
                  "Upload an OpenAPI spec or point Avanamy at a live API URL. We support authenticated polling for private APIs.",
              },
              {
                step: "02",
                icon: GitCompare,
                title: "Detect changes",
                description:
                  "We automatically detect breaking vs non-breaking changes, with AI-generated summaries of what changed and why it matters.",
              },
              {
                step: "03",
                icon: FileCode,
                title: "Analyze impact",
                description:
                  "Avanamy scans your connected repositories and shows exactly which files, functions, and line numbers are affected.",
              },
              {
                step: "04",
                icon: Bell,
                title: "Alert before prod",
                description:
                  "Get notified the moment a breaking change is detected — before it reaches users, deploys, or on-call rotations.",
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-slate-100 absolute -top-2 -left-2">
                  {item.step}
                </div>
                <div className="relative bg-white rounded-xl border border-slate-200 p-6 h-full">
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
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/how-it-works" className="btn-secondary">
              Learn more about how it works
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Why Avanamy is different
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Not just &ldquo;something changed&rdquo; — we show you what breaks and where.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FileCode,
                title: "Code-level impact",
                description:
                  "Other tools tell you an API changed. We tell you which files, which functions, and which line numbers in YOUR codebase are affected.",
              },
              {
                icon: Shield,
                title: "Schemas as contracts",
                description:
                  "We treat OpenAPI specs as the source of truth. Breaking changes are detected by analyzing the actual contract, not guessing from traffic.",
              },
              {
                icon: History,
                title: "Full version history",
                description:
                  "Every change is versioned, diffed, and summarized. Go back in time to see what changed, when, and what the impact was.",
              },
              {
                icon: Lock,
                title: "Works with private APIs",
                description:
                  "Authenticated polling means you can monitor internal APIs, not just public ones. API keys, bearer tokens, basic auth — all supported.",
              },
              {
                icon: Users,
                title: "Team-ready from day one",
                description:
                  "Organizations, role-based access control, and shared workspaces. Built for teams, not just solo developers.",
              },
              {
                icon: Bell,
                title: "Pre-production feedback",
                description:
                  "Alerts happen when changes are detected, not when production breaks. Shift left on API dependency failures.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-slate-200 bg-white hover:border-avanamy-purple/30 transition-colors"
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

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Stop finding out about API breaks in production
          </h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Join the beta and be the first to know when your API dependencies
            change — with exact impact analysis for your codebase.
          </p>
          <div className="mt-10">
            <Link
              href="/request-beta"
              className="inline-flex items-center justify-center px-8 py-4 bg-avanamy-purple text-white font-semibold rounded-lg hover:bg-avanamy-purple-dark transition-colors text-lg"
            >
              Request Beta Access
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            We&apos;re selectively onboarding teams. Usually respond within 48 hours.
          </p>
        </div>
      </section>
    </>
  );
}
