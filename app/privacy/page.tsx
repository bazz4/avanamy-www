export const metadata = {
  title: "Privacy Policy - Avanamy",
  description: "Avanamy privacy policy",
};

export default function PrivacyPage() {
  return (
    <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-3xl mx-auto px-6">
        <div className="rounded-xl border border-slate-200/80 bg-white/90 p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Privacy Policy
          </h1>
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 leading-relaxed">
              This privacy policy will be updated before public launch. For questions
              about how we handle your data, please see our{" "}
              <a href="/security" className="text-avanamy-purple hover:underline">
                Security page
              </a>{" "}
              or contact us at{" "}
              <a
                href="mailto:privacy@avanamy.com"
                className="text-avanamy-purple hover:underline"
              >
                privacy@avanamy.com
              </a>
              .
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              <strong>Last updated:</strong> January 2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
