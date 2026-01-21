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
import AvanamyArchitectureDiagram from "@/components/architecture-diagram";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-slate-50">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-avanamy-purple/10 via-slate-50 to-white -z-10" />

        <div className="max-w-6xl mx-auto px-6 pt-16 pb-16 md:pt-20 md:pb-20">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <p className="text-avanamy-purple/90 font-mono font-semibold tracking-[0.2em] uppercase text-xs mb-4">
              API Dependency Intelligence
            </p>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
              Catch breaking API changes{" "}
              <span className="text-avanamy-purple">before production does</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Avanamy diffs every versioned API change and maps it to the exact
              files and lines in your repos, so teams fix issues before production
              incidents.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/request-beta" className="btn-primary">
                Request Beta Access
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/how-it-works" className="btn-secondary">
                See How It Works
              </Link>
            </div>

            {/* Trust signal */}
            <p className="mt-6 text-sm text-slate-500 max-w-2xl">
              Built for teams managing production APIs and real change workflows.
            </p>
          </div>
        </div>
      </section>

      {/* What's Built Section - Credibility Strip */}
      <section className="border-b border-slate-200/70 bg-slate-50/60">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <p className="text-center text-xs font-mono font-semibold text-slate-500 uppercase tracking-[0.2em] mb-7">
            What Avanamy Does Today
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
            {[
              { icon: GitCompare, label: "OpenAPI diff & version history" },
              { icon: Lock, label: "Authenticated API polling" },
              { icon: Users, label: "Organizations & role-based access" },
              { icon: FileCode, label: "Impact analysis with file/line refs" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-xl bg-white border border-avanamy-blue/30 flex items-center justify-center mb-3">
                  <item.icon className="h-5 w-5 text-avanamy-purple" />
                </div>
                <p className="text-sm text-slate-700 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              The problem with API changes
            </h2>
            <p className="mt-3 text-base md:text-lg text-slate-600">
              You find out an API changed when production breaks. The changelog
              didn&apos;t tell you if <em>your</em> code was affected. Sound familiar?
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                quote: "An API changed - but we didn't know until prod",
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
                className="p-5 rounded-xl border border-slate-200/80 bg-white/90 hover:border-avanamy-blue/30 transition-colors shadow-sm"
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
      <section className="py-16 md:py-20 bg-avanamy-purple/6 border-y border-avanamy-purple/15">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              How Avanamy works
            </h2>
            <p className="mt-3 text-base md:text-lg text-slate-600">
              A pipeline built for change detection, impact mapping, and early alerts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  "We classify breaking vs non-breaking changes and summarize what changed.",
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
                  "Get notified the moment a breaking change is detected - before it reaches users, deploys, or on-call rotations.",
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-avanamy-purple/15 absolute -top-2 -left-2">
                  {item.step}
                </div>
                <div className="relative bg-white/90 rounded-xl border border-slate-200/80 p-5 h-full shadow-sm">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                      i === 1 ? "bg-avanamy-green/10" : "bg-avanamy-purple/10"
                    }`}
                  >
                    <item.icon
                      className={`h-5 w-5 ${
                        i === 1 ? "text-avanamy-green" : "text-avanamy-purple"
                      }`}
                    />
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

          <div className="mt-10 text-center">
            <Link href="/how-it-works" className="btn-secondary">
              Learn more about how it works
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* System Diagram Section */}
      <section className="border-b border-slate-800">
        <AvanamyArchitectureDiagram />
      </section>

      {/* Outputs Section */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-avanamy-purple/90 font-mono font-semibold tracking-[0.2em] uppercase text-xs mb-3">
              Concrete Outputs
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              What teams get from Avanamy
            </h2>
            <p className="mt-3 text-base md:text-lg text-slate-600">
              Clear, actionable artifacts - not just notifications.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Diff reports",
                description:
                  "Versioned diffs with breaking vs non-breaking classification and concise summaries.",
              },
              {
                title: "Impact maps",
                description:
                  "Exact file and line references across your repos for every affected endpoint.",
              },
              {
                title: "Alert signals",
                description:
                  "Targeted alerts routed to the right teams before production is impacted.",
              },
              {
                title: "Versioned docs",
                description:
                  "Auto-generated HTML and Markdown docs from specs, stored and diffable.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-avanamy-blue/20 bg-slate-50/70 p-5"
              >
                <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  {item.title}
                  {item.title === "Alert signals" && (
                    <span className="inline-block h-2 w-2 rounded-full bg-avanamy-green" />
                  )}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assist Section */}
      <section className="py-16 md:py-20 bg-avanamy-purple/6 border-b border-avanamy-purple/15">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-avanamy-purple/90 font-mono font-semibold tracking-[0.2em] uppercase text-xs mb-3">
              AI Assist
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Documentation and summaries as a bonus
            </h2>
            <p className="mt-3 text-base md:text-lg text-slate-600 leading-relaxed">
              We also generate clean HTML and Markdown docs from your specs and provide
              short change summaries so teams have up-to-date references without
              manual rewrites.
            </p>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Why Avanamy is different
            </h2>
            <p className="mt-3 text-base md:text-lg text-slate-600">
              Not just &ldquo;something changed&rdquo; - we show you what breaks and where.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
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
                  "Authenticated polling means you can monitor internal APIs, not just public ones. API keys, bearer tokens, basic auth - all supported.",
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
                className="p-5 rounded-xl border border-slate-200/80 bg-white/90 hover:border-avanamy-purple/30 transition-colors"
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
      <section className="py-16 md:py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Stop finding out about API breaks in production
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
            Join the beta and be the first to know when your API dependencies
            change - with exact impact analysis for your codebase.
          </p>
          <div className="mt-8">
            <Link
              href="/request-beta"
              className="btn-primary text-base px-7 py-3 focus-visible:ring-offset-slate-950"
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
