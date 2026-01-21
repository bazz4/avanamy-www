import React from "react";

const AvanamyArchitectureDiagram = () => {
  return (
    <div className="w-full bg-slate-950 p-8 font-mono text-sm">
      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Architecture Overview</h2>
        <p className="text-slate-400">API Contract Intelligence Platform</p>
      </div>

      {/* Main Flow Container */}
      <div className="flex flex-col gap-6">
        {/* Row 1: External APIs + Your Code */}
        <div className="flex justify-center gap-16">
          {/* External APIs */}
          <div className="flex flex-col items-center">
            <div className="bg-slate-900/80 border-2 border-avanamy-blue/50 rounded-lg p-4 w-48 text-center">
              <div className="text-avanamy-blue font-semibold mb-2">External APIs</div>
              <div className="text-xs text-slate-400 space-y-1">
                <div>Stripe</div>
                <div>Twilio</div>
                <div>GitHub</div>
                <div className="text-slate-500">+ any OpenAPI spec</div>
              </div>
            </div>
            <div className="w-0.5 h-6 bg-avanamy-blue/60"></div>
            <svg className="w-4 h-4 text-avanamy-blue mt-2" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 12l-6-6h12z" />
            </svg>
          </div>

          {/* Your Code */}
          <div className="flex flex-col items-center">
            <div className="bg-slate-900/80 border-2 border-avanamy-purple/50 rounded-lg p-4 w-48 text-center">
              <div className="text-avanamy-purple font-semibold mb-2">Your Codebase</div>
              <div className="text-xs text-slate-400 space-y-1">
                <div>GitHub Repositories</div>
                <div className="text-slate-500">JS/TS, Python, Go,</div>
                <div className="text-slate-500">Java, C#, Ruby, PHP</div>
              </div>
            </div>
            <div className="w-0.5 h-6 bg-avanamy-purple/60"></div>
            <svg className="w-4 h-4 text-avanamy-purple mt-2" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 12l-6-6h12z" />
            </svg>
          </div>
        </div>

        {/* Row 2: Avanamy Core - Two Parallel Processes */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mx-auto max-w-4xl">
          <div className="text-center text-avanamy-purple font-bold mb-6 text-lg">AVANAMY</div>

          <div className="flex justify-center gap-8">
            {/* Left Process: API Monitoring */}
            <div className="flex flex-col items-center gap-3 flex-1">
              <div className="bg-slate-900/70 border border-avanamy-blue/50 rounded-lg p-3 w-full max-w-xs">
                <div className="text-avanamy-blue font-semibold text-center text-xs mb-2">1. MONITOR</div>
                <div className="text-xs text-slate-400 text-center">
                  Poll OpenAPI specs automatically
                </div>
              </div>

              <svg className="w-4 h-4 text-slate-500" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 12l-6-6h12z" />
              </svg>

              <div className="bg-slate-900/70 border border-avanamy-blue/50 rounded-lg p-3 w-full max-w-xs">
                <div className="text-avanamy-blue font-semibold text-center text-xs mb-2">2. DETECT</div>
                <div className="text-xs text-slate-400 text-center">
                  Compare versions via SHA256 hash
                </div>
              </div>

              <svg className="w-4 h-4 text-slate-500" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 12l-6-6h12z" />
              </svg>

              <div className="bg-slate-900/70 border border-avanamy-blue/50 rounded-lg p-3 w-full max-w-xs">
                <div className="text-avanamy-blue font-semibold text-center text-xs mb-2">3. CLASSIFY</div>
                <div className="text-xs text-slate-400 text-center">
                  Breaking vs non-breaking changes
                </div>
              </div>
            </div>

            {/* Center Divider */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-px h-full bg-slate-700"></div>
            </div>

            {/* Right Process: Code Scanning */}
            <div className="flex flex-col items-center gap-3 flex-1">
              <div className="bg-slate-900/70 border border-avanamy-purple/50 rounded-lg p-3 w-full max-w-xs">
                <div className="text-avanamy-purple font-semibold text-center text-xs mb-2">1. SCAN</div>
                <div className="text-xs text-slate-400 text-center">
                  Clone repos via GitHub App
                </div>
              </div>

              <svg className="w-4 h-4 text-slate-500" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 12l-6-6h12z" />
              </svg>

              <div className="bg-slate-900/70 border border-avanamy-purple/50 rounded-lg p-3 w-full max-w-xs">
                <div className="text-avanamy-purple font-semibold text-center text-xs mb-2">2. EXTRACT</div>
                <div className="text-xs text-slate-400 text-center">
                  Find API calls (fetch, axios, etc.)
                </div>
              </div>

              <svg className="w-4 h-4 text-slate-500" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 12l-6-6h12z" />
              </svg>

              <div className="bg-slate-900/70 border border-avanamy-purple/50 rounded-lg p-3 w-full max-w-xs">
                <div className="text-avanamy-purple font-semibold text-center text-xs mb-2">3. MAP</div>
                <div className="text-xs text-slate-400 text-center">
                  Endpoint -&gt; file -&gt; line number
                </div>
              </div>
            </div>
          </div>

          {/* Converging arrows */}
          <div className="flex justify-center mt-4">
            <div className="flex items-end gap-2">
              <div className="w-16 h-0.5 bg-avanamy-blue/60 transform -skew-y-12 origin-right"></div>
              <svg className="w-4 h-4 text-avanamy-purple" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 12l-6-6h12z" />
              </svg>
              <div className="w-16 h-0.5 bg-avanamy-purple/60 transform skew-y-12 origin-left"></div>
            </div>
          </div>

          {/* Impact Analysis - The Core Value */}
          <div className="mt-6 bg-red-950 border-2 border-red-700 rounded-lg p-4 mx-auto max-w-md">
            <div className="text-red-400 font-bold text-center mb-2">IMPACT ANALYSIS</div>
            <div className="text-xs text-slate-300 text-center">
              Match breaking changes -&gt; affected code
            </div>
            <div className="mt-3 bg-slate-950 rounded p-2 text-xs font-mono">
              <div className="text-slate-200">DELETE /v1/charges removed</div>
              <div className="text-slate-400 mt-1">
                -&gt; <span className="text-avanamy-blue">billing.ts</span>:
                <span className="text-slate-200">247</span>
              </div>
              <div className="text-slate-400">
                -&gt; <span className="text-avanamy-blue">refunds.ts</span>:
                <span className="text-slate-200">89</span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Outputs */}
        <div className="flex justify-center">
          <svg className="w-4 h-4 text-avanamy-purple" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 12l-6-6h12z" />
          </svg>
        </div>

        <div className="flex justify-center gap-6 flex-wrap">
          {/* Alert */}
          <div className="bg-emerald-950 border border-emerald-700 rounded-lg p-3 w-40 text-center">
            <div className="text-emerald-400 font-semibold text-xs mb-1">ALERT</div>
            <div className="text-xs text-slate-400">Email / Slack / Webhook</div>
          </div>

          {/* Dashboard */}
          <div className="bg-emerald-950 border border-emerald-700 rounded-lg p-3 w-40 text-center">
            <div className="text-emerald-400 font-semibold text-xs mb-1">DASHBOARD</div>
            <div className="text-xs text-slate-400">Impact visualization</div>
          </div>

          {/* Version History */}
          <div className="bg-emerald-950 border border-emerald-700 rounded-lg p-3 w-40 text-center">
            <div className="text-emerald-400 font-semibold text-xs mb-1">HISTORY</div>
            <div className="text-xs text-slate-400">Full change timeline</div>
          </div>

          {/* AI Summary */}
          <div className="bg-emerald-950 border border-emerald-700 rounded-lg p-3 w-40 text-center">
            <div className="text-emerald-400 font-semibold text-xs mb-1">AI SUMMARY</div>
            <div className="text-xs text-slate-400">Claude-generated</div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="text-center mt-6 pt-6 border-t border-slate-800">
          <div className="text-slate-500 text-xs">
            Know exactly what breaks <span className="text-avanamy-purple font-semibold">before</span> production goes down
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvanamyArchitectureDiagram;
