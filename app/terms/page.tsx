export const metadata = {
  title: "Terms of Service — Avanamy",
  description: "Avanamy terms of service",
};

export default function TermsPage() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Terms of Service</h1>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 leading-relaxed">
            Terms of service will be published before public launch. For questions,
            please contact us at{" "}
            <a
              href="mailto:legal@avanamy.com"
              className="text-avanamy-purple hover:underline"
            >
              legal@avanamy.com
            </a>
            .
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            <strong>Last updated:</strong> January 2026
          </p>
        </div>
      </div>
    </section>
  );
}
