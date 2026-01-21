"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";

export default function RequestBetaPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    email: "",
    company: "",
    apiTypes: [] as string[],
    usesGitHub: false,
    usesGitLab: false,
    mustHave: "",
    // Honeypot field for spam protection
    website: "",
  });

  const handleCheckboxChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      apiTypes: prev.apiTypes.includes(value)
        ? prev.apiTypes.filter((v) => v !== value)
        : [...prev.apiTypes, value],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Honeypot check - if filled, it's likely a bot
    if (formData.website) {
      // Silently "succeed" for bots
      router.push("/thank-you");
      return;
    }

    setIsSubmitting(true);

    try {
      // For now, using Formspree. Replace FORM_ID with your actual Formspree form ID
      // Or replace this entire block with a call to your avanamy-backend
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          company: formData.company,
          apiTypes: formData.apiTypes.join(", "),
          usesGitHub: formData.usesGitHub,
          usesGitLab: formData.usesGitLab,
          mustHave: formData.mustHave,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        router.push("/thank-you");
      } else {
        throw new Error("Failed to submit");
      }
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Request beta access
            </h1>
            <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">
              We&apos;re selectively onboarding teams to ensure we can provide a
              great experience. Tell us a bit about your use case and we&apos;ll
              be in touch.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-2xl mx-auto px-6">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-xl border border-slate-200/80 bg-slate-50/70 p-6 md:p-8"
          >
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-900 mb-2"
              >
                Work email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200/80 bg-white focus:border-avanamy-purple focus:ring-2 focus:ring-avanamy-purple/20 outline-none transition-colors"
                placeholder="you@company.com"
              />
            </div>

            {/* Company */}
            <div>
              <label
                htmlFor="company"
                className="block text-sm font-medium text-slate-900 mb-2"
              >
                Company or team name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                required
                value={formData.company}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, company: e.target.value }))
                }
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200/80 bg-white focus:border-avanamy-purple focus:ring-2 focus:ring-avanamy-purple/20 outline-none transition-colors"
                placeholder="Acme Inc."
              />
            </div>

            {/* API Types */}
            <fieldset>
              <legend className="block text-sm font-medium text-slate-900 mb-3">
                What kind of APIs are you monitoring?
              </legend>
              <div className="space-y-3">
                {[
                  { value: "public-saas", label: "Public SaaS APIs (Stripe, Twilio, etc.)" },
                  { value: "internal", label: "Internal APIs (your own microservices)" },
                  { value: "partner", label: "Partner/vendor APIs" },
                  { value: "other", label: "Other" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3 cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      name="apiTypes"
                      value={option.value}
                      checked={formData.apiTypes.includes(option.value)}
                      onChange={() => handleCheckboxChange(option.value)}
                      className="w-4 h-4 rounded border-slate-300 text-avanamy-purple focus:ring-avanamy-purple"
                    />
                    <span className="text-slate-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Source Control */}
            <fieldset>
              <legend className="block text-sm font-medium text-slate-900 mb-3">
                Where is your code hosted?
              </legend>
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-3 cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    name="usesGitHub"
                    checked={formData.usesGitHub}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        usesGitHub: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 rounded border-slate-300 text-avanamy-purple focus:ring-avanamy-purple"
                  />
                  <span className="text-slate-700">GitHub</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    name="usesGitLab"
                    checked={formData.usesGitLab}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        usesGitLab: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 rounded border-slate-300 text-avanamy-purple focus:ring-avanamy-purple"
                  />
                  <span className="text-slate-700">GitLab</span>
                </label>
              </div>
            </fieldset>

            {/* Must Have */}
            <div>
              <label
                htmlFor="mustHave"
                className="block text-sm font-medium text-slate-900 mb-2"
              >
                What would make Avanamy a must-have for your team?
              </label>
              <textarea
                id="mustHave"
                name="mustHave"
                rows={4}
                value={formData.mustHave}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, mustHave: e.target.value }))
                }
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200/80 bg-white focus:border-avanamy-purple focus:ring-2 focus:ring-avanamy-purple/20 outline-none transition-colors resize-none"
                placeholder="Tell us about your pain points with API changes..."
              />
              <p className="mt-2 text-sm text-slate-500">
                Optional, but helps us prioritize features
              </p>
            </div>

            {/* Honeypot - hidden from real users */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">
                Website (leave blank)
                <input
                  type="text"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, website: e.target.value }))
                  }
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full sm:w-auto text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Request Access
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-slate-500">
              We typically respond within 48 hours. No spam, ever.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
