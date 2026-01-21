import React from "react";

const AvanamyArchitectureDiagram = () => {
  return (
    <div className="w-full bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 p-8 md:p-12 font-mono text-sm">
      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">How Avanamy Works</h2>
        <p className="text-slate-400 text-sm">Continuous API monitoring with code-level impact analysis</p>
      </div>

      {/* Main Pipeline - Horizontal Flow */}
      <div className="max-w-6xl mx-auto">
        {/* Stage 1: Inputs */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-slate-700"></div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Inputs</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-700 to-slate-700"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* External APIs */}
            <div className="group">
              <div className="bg-slate-800/40 backdrop-blur border-2 border-avanamy-blue/40 rounded-xl p-5 hover:border-avanamy-blue/60 transition-all hover:shadow-lg hover:shadow-avanamy-blue/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-avanamy-blue animate-pulse"></div>
                  <div className="text-avanamy-blue font-bold text-sm uppercase tracking-wider">External APIs</div>
                </div>
                <div className="text-xs text-slate-400 space-y-2 pl-5">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">→</span>
                    <span>OpenAPI specs (JSON/YAML)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">→</span>
                    <span>Live URL polling</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">→</span>
                    <span>Authenticated endpoints</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center mt-3">
                <div className="w-px h-6 bg-gradient-to-b from-avanamy-blue/60 to-transparent"></div>
              </div>
            </div>

            {/* Your Code */}
            <div className="group">
              <div className="bg-slate-800/40 backdrop-blur border-2 border-avanamy-purple/40 rounded-xl p-5 hover:border-avanamy-purple/60 transition-all hover:shadow-lg hover:shadow-avanamy-purple/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-avanamy-purple animate-pulse"></div>
                  <div className="text-avanamy-purple font-bold text-sm uppercase tracking-wider">Your Repositories</div>
                </div>
                <div className="text-xs text-slate-400 space-y-2 pl-5">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">→</span>
                    <span>GitHub integration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">→</span>
                    <span>Multi-language support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">→</span>
                    <span>Automatic code scanning</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center mt-3">
                <div className="w-px h-6 bg-gradient-to-b from-avanamy-purple/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Stage 2: Processing Engine */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-slate-700"></div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avanamy Engine</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-700 to-slate-700"></div>
          </div>

          <div className="relative bg-slate-800/60 backdrop-blur border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-2xl">
            {/* Accent corners */}
            <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-avanamy-purple rounded-tl-2xl"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-avanamy-blue rounded-br-2xl"></div>

            <div className="grid md:grid-cols-3 gap-6 relative z-10">
              {/* Monitor & Detect */}
              <div className="space-y-4">
                <div className="bg-slate-900/70 border border-avanamy-blue/30 rounded-lg p-4 hover:border-avanamy-blue/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-avanamy-blue"></div>
                    <div className="text-avanamy-blue font-bold text-xs uppercase">1. Monitor</div>
                  </div>
                  <div className="text-xs text-slate-400">
                    Continuous polling of API specs
                  </div>
                </div>
                <div className="flex justify-center">
                  <svg className="w-4 h-4 text-slate-600" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 12l-6-6h12z" />
                  </svg>
                </div>
                <div className="bg-slate-900/70 border border-avanamy-blue/30 rounded-lg p-4 hover:border-avanamy-blue/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-avanamy-blue"></div>
                    <div className="text-avanamy-blue font-bold text-xs uppercase">2. Detect</div>
                  </div>
                  <div className="text-xs text-slate-400">
                    SHA256 hash comparison
                  </div>
                </div>
              </div>

              {/* Arrow from column 1 to column 2 */}
              <div className="hidden md:flex absolute left-[33%] top-1/2 -translate-x-1/2 -translate-y-1/2 items-center z-0">
                <svg className="w-6 h-6 text-slate-600" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M12 8l-6-6v12z" />
                </svg>
              </div>

              {/* Classify & Diff */}
              <div className="space-y-4">

                <div className="bg-slate-900/70 border border-[rgba(92,102,242,0.4)] rounded-lg p-4 hover:border-[rgba(92,102,242,0.6)] transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#5C66F2]"></div>
                    <div className="text-[#5C66F2] font-bold text-xs uppercase">3. Diff</div>
                  </div>
                  <div className="text-xs text-slate-400">
                    Version comparison & changelog
                  </div>
                </div>
                <div className="flex justify-center">
                  <svg className="w-4 h-4 text-slate-600" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 12l-6-6h12z" />
                  </svg>
                </div>
                <div className="bg-slate-900/70 border border-[rgba(92,102,242,0.4)] rounded-lg p-4 hover:border-[rgba(92,102,242,0.6)] transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#5C66F2]"></div>
                    <div className="text-[#5C66F2] font-bold text-xs uppercase">4. Classify</div>
                  </div>
                  <div className="text-xs text-slate-400">
                    Breaking vs non-breaking
                  </div>
                </div>
              </div>

              {/* Arrow from column 2 to column 3 */}
              <div className="hidden md:flex absolute left-[66.66%] top-1/2 -translate-x-1/2 -translate-y-1/2 items-center z-0">
                <svg className="w-6 h-6 text-slate-600" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M12 8l-6-6v12z" />
                </svg>
              </div>

              {/* Scan & Map */}
              <div className="space-y-4">
                <div className="bg-slate-900/70 border border-avanamy-purple/30 rounded-lg p-4 hover:border-avanamy-purple/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-avanamy-purple"></div>
                    <div className="text-avanamy-purple font-bold text-xs uppercase">5. Scan</div>
                  </div>
                  <div className="text-xs text-slate-400">
                    AST analysis of repositories
                  </div>
                </div>
                <div className="flex justify-center">
                  <svg className="w-4 h-4 text-slate-600" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 12l-6-6h12z" />
                  </svg>
                </div>
                <div className="bg-slate-900/70 border border-avanamy-purple/30 rounded-lg p-4 hover:border-avanamy-purple/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-avanamy-purple"></div>
                    <div className="text-avanamy-purple font-bold text-xs uppercase">6. Map</div>
                  </div>
                  <div className="text-xs text-slate-400">
                    Endpoint → file → line
                  </div>
                </div>
              </div>
            </div>

            {/* Convergence to Impact Analysis */}
            <div className="mt-8 flex justify-center">
              <div className="flex items-center gap-1">
                <div className="w-16 h-px bg-gradient-to-r from-avanamy-blue/60 to-transparent"></div>
                <svg className="w-5 h-5 text-red-400" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 12l-6-6h12z" />
                </svg>
                <div className="w-16 h-px bg-gradient-to-l from-avanamy-purple/60 to-transparent"></div>
              </div>
            </div>

            {/* Core Value: Impact Analysis */}
            <div className="mt-6 bg-gradient-to-br from-red-950/80 to-red-900/60 border-2 border-red-600/50 rounded-xl p-5 max-w-2xl mx-auto shadow-lg shadow-red-900/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
                <div className="text-red-300 font-bold uppercase tracking-wider">Impact Analysis</div>
              </div>
              <div className="text-xs text-slate-300 mb-3">
                Match breaking changes to affected code with file and line precision
              </div>
              <div className="bg-slate-950/80 rounded-lg p-3 border border-slate-700/50">
                <div className="font-mono text-xs space-y-2">
                  <div className="text-red-300 font-semibold">Breaking: DELETE /v1/charges removed</div>
                  <div className="pl-3 space-y-1 text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">→</span>
                      <span className="text-avanamy-blue">payments-service/billing.ts</span>
                      <span className="text-slate-500">:</span>
                      <span className="text-white">247</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">→</span>
                      <span className="text-avanamy-blue">payments-service/refunds.ts</span>
                      <span className="text-slate-500">:</span>
                      <span className="text-white">89</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">→</span>
                      <span className="text-avanamy-purple">checkout-frontend/charges.ts</span>
                      <span className="text-slate-500">:</span>
                      <span className="text-white">34</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <div className="w-px h-8 bg-gradient-to-b from-slate-700 to-transparent"></div>
          </div>
        </div>

        {/* Stage 3: Outputs */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-slate-700"></div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Outputs</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-700 to-slate-700"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {/* Alert */}
            <div className="bg-emerald-900/30 backdrop-blur border border-emerald-600/40 rounded-lg p-4 text-center hover:border-emerald-500/60 transition-all hover:shadow-lg hover:shadow-emerald-900/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <div className="text-emerald-400 font-bold text-xs uppercase">Alert</div>
              </div>
              <div className="text-xs text-slate-400">Email / Slack / Webhook</div>
            </div>

            {/* Dashboard */}
            <div className="bg-emerald-900/30 backdrop-blur border border-emerald-600/40 rounded-lg p-4 text-center hover:border-emerald-500/60 transition-all hover:shadow-lg hover:shadow-emerald-900/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <div className="text-emerald-400 font-bold text-xs uppercase">Dashboard</div>
              </div>
              <div className="text-xs text-slate-400">Impact visualization</div>
            </div>

            {/* Version History */}
            <div className="bg-emerald-900/30 backdrop-blur border border-emerald-600/40 rounded-lg p-4 text-center hover:border-emerald-500/60 transition-all hover:shadow-lg hover:shadow-emerald-900/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <div className="text-emerald-400 font-bold text-xs uppercase">History</div>
              </div>
              <div className="text-xs text-slate-400">Full changelog</div>
            </div>

            {/* AI Docs */}
            <div className="bg-emerald-900/30 backdrop-blur border border-emerald-600/40 rounded-lg p-4 text-center hover:border-emerald-500/60 transition-all hover:shadow-lg hover:shadow-emerald-900/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <div className="text-emerald-400 font-bold text-xs uppercase">AI Docs</div>
              </div>
              <div className="text-xs text-slate-400">Generated docs</div>
            </div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="text-center mt-10 pt-8 border-t border-slate-800/50">
          <div className="text-slate-400 text-sm">
            Know exactly what breaks <span className="text-avanamy-green font-semibold">before</span> production goes down
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvanamyArchitectureDiagram;
