import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Thank You - Avanamy",
  description: "Your beta access request has been received.",
};

export default function ThankYouPage() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-xl mx-auto px-6 py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-avanamy-green/10 flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="h-8 w-8 text-avanamy-green" />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
          You&apos;re on the list
        </h1>
        
        <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">
          Thanks for your interest in Avanamy. We&apos;ve received your request
          and will be in touch within 48 hours.
        </p>
        
        <div className="mt-6 p-5 rounded-xl bg-white/90 border border-slate-200/80 text-left">
          <h2 className="font-semibold text-slate-900 mb-3">
            What happens next?
          </h2>
          <ol className="space-y-3 text-sm text-slate-600">
            <li className="flex gap-3">
              <span className="font-semibold text-avanamy-purple">1.</span>
              We&apos;ll review your request and reach out via email
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-avanamy-purple">2.</span>
              We&apos;ll set up a quick call to understand your use case
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-avanamy-purple">3.</span>
              You&apos;ll get access to Avanamy with onboarding support
            </li>
          </ol>
        </div>
        
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-secondary">
            Back to Home
          </Link>
          <Link href="/how-it-works" className="btn-ghost">
            Learn More
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
