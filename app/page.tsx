"use client";

import HowItWorks from "./components/HowItWorks";

export default function Page() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        backgroundColor: "#ffffff",
      }}
    >
      <section
        aria-labelledby="hero-title"
        style={{
          maxWidth: "960px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <p
          style={{
            color: "#B800E6",
            fontWeight: 600,
            letterSpacing: "0.05em",
            marginBottom: "0.75rem",
          }}
        >
          DEPENDABOT FOR APIS
        </p>

        <h1
          id="hero-title"
          style={{
            fontSize: "2.5rem",
            lineHeight: 1.2,
            fontWeight: 700,
            marginBottom: "1rem",
          }}
        >
          Catch breaking API changes <br /> before production does
        </h1>

        <p
          style={{
            fontSize: "1.125rem",
            color: "#374151",
            maxWidth: "720px",
            margin: "0 auto 2rem",
          }}
        >
          Avanamy continuously monitors your APIs, detects breaking changes,
          and shows exactly which code will break — before it impacts users.
        </p>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            style={{
              backgroundColor: "#B800E6",
              color: "#ffffff",
              padding: "0.75rem 1.5rem",
              borderRadius: "8px",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
            }}
            aria-label="Request beta access"
          >
            Request Beta Access
          </button>

          <button
            style={{
              backgroundColor: "transparent",
              color: "#00CCFF",
              padding: "0.75rem 1.5rem",
              borderRadius: "8px",
              fontWeight: 600,
              border: "2px solid #00CCFF",
              cursor: "pointer",
            }}
            aria-label="Learn how Avanamy works"
          >
            How It Works
          </button>
          <section className="mt-24 max-w-5xl mx-auto px-6">
  <h2 className="text-3xl font-bold text-slate-900 text-center">
    How Avanamy Works
  </h2>

  <p className="mt-4 text-slate-600 text-center max-w-2xl mx-auto">
    Avanamy continuously monitors your APIs and your code so breaking changes
    never reach production unnoticed.
  </p>

  <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="rounded-xl border border-slate-200 p-6 bg-white">
      <h3 className="font-semibold text-slate-900">
        1. Connect an API
      </h3>
      <p className="mt-2 text-slate-600 text-sm">
        Upload an OpenAPI spec or let Avanamy automatically poll a live API.
      </p>
    </div>

    <div className="rounded-xl border border-slate-200 p-6 bg-white">
      <h3 className="font-semibold text-slate-900">
        2. Detect changes
      </h3>
      <p className="mt-2 text-slate-600 text-sm">
        We detect breaking and non-breaking API changes as soon as they happen.
      </p>
    </div>

    <div className="rounded-xl border border-slate-200 p-6 bg-white">
      <h3 className="font-semibold text-slate-900">
        3. Analyze impact
      </h3>
      <p className="mt-2 text-slate-600 text-sm">
        Avanamy scans your repositories to find exactly which files and endpoints
        are affected.
      </p>
    </div>

    <div className="rounded-xl border border-slate-200 p-6 bg-white">
      <h3 className="font-semibold text-slate-900">
        4. Alert before prod
      </h3>
      <p className="mt-2 text-slate-600 text-sm">
        Get notified before broken APIs reach users, deploys, or on-call rotations.
      </p>
    </div>
  </div>
</section>

        </div>
      </section>
    </main>
  );
  
}

