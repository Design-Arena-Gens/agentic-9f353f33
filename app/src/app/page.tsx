export default function Home() {
  const toggles = [
    { label: "ai native", active: true },
    { label: "agent guide", active: false },
    { label: "deep plan mode", active: false },
  ];

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden px-6 pb-20 pt-16 sm:pt-20 md:pt-24">
      <div className="pointer-events-none absolute left-1/2 top-6 h-72 w-72 -translate-x-2/3 rounded-full bg-cyan-400/35 blur-[140px] opacity-70" />
      <div className="pointer-events-none absolute right-[-14rem] top-1/4 h-[28rem] w-[28rem] rounded-full bg-sky-500/20 blur-[160px]" />
      <div className="pointer-events-none absolute left-[-12rem] bottom-[-10rem] h-[24rem] w-[24rem] rounded-full bg-emerald-400/30 blur-[150px]" />

      <section className="relative z-10 w-full max-w-5xl">
        <div className="frosted-panel relative overflow-hidden rounded-[38px] border border-white/10 px-8 py-12 shadow-[0_50px_140px_-80px_rgba(56,189,248,0.65)] sm:px-12 md:px-16 md:py-16">
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-60" />
          <div className="pointer-events-none absolute -left-24 top-10 h-40 w-40 rounded-full bg-cyan-400/30 blur-[120px]" />
          <div className="pointer-events-none absolute -right-10 bottom-10 h-32 w-32 rounded-full bg-sky-500/20 blur-[100px]" />
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/80">
            nebula foundry
          </span>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-white drop-shadow-[0_16px_60px_rgba(56,189,248,0.45)] sm:text-5xl md:text-6xl">
            The next-generation, no-code launchpad for fully agentic products.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-200/80 sm:text-xl">
            Fuse AI-native flows, data orchestration, and instant deployment into
            one paradoxically simple canvas. Design deep product strategies,
            choreograph autonomous agents, and ship production-grade experiences
            without touching a code editor.
          </p>
          <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-200/70">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.75)]" />
              Adaptive agent choreography
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.75)]" />
              Deployment-ready in real time
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.75)]" />
              Context-aware modelling engine
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mt-14 flex w-full justify-center">
        <div className="glass-outline relative w-full max-w-5xl rounded-[34px] border border-cyan-100/15 bg-slate-950/40 p-8 shadow-[0_40px_140px_-90px_rgba(34,211,238,0.8)] sm:p-10 md:p-14">
          <div className="pointer-events-none absolute inset-x-16 top-6 h-[1px] bg-gradient-to-r from-transparent via-cyan-100/50 to-transparent opacity-50" />
          <div className="pointer-events-none absolute left-1/2 top-8 h-28 w-28 -translate-x-1/2 rounded-full bg-cyan-400/25 blur-[90px]" />
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.32em] text-cyan-100/70">
                describe your impossible build
              </span>
              <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                Stream the blueprint directly into the Nebula engine.
              </h2>
            </div>
            <button
              type="button"
              className="hover-shift inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-400/15 px-4 py-2 text-sm font-medium text-cyan-100/90 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200/50"
            >
              Preview the orchestration
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cyan-300/30 text-[0.65rem] text-white">
                ↗
              </span>
            </button>
          </div>

          <div className="mt-10 flex w-full justify-center">
            <div
              className="relative w-full rounded-[28px] border border-white/10 bg-white/[0.04] shadow-[0_25px_80px_-60px_rgba(56,189,248,0.65)]"
              style={{ width: "min(66vw, 960px)" }}
            >
              <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/5 opacity-40" />
              <textarea
                id="project-vision"
                placeholder="Translate product lore, agent roles, desired rituals, key integrations, and user moments into a single stream..."
                className="w-full resize-none rounded-[28px] border border-white/5 bg-slate-900/40 px-8 py-8 text-lg text-slate-100 outline-none transition focus:border-cyan-100/60 focus:bg-slate-900/55 focus:shadow-[0_0_0_1px_rgba(165,243,252,0.45)] focus-visible:ring-2 focus-visible:ring-cyan-200/40 placeholder:text-slate-300/40"
                style={{
                  minHeight: "clamp(220px, 22vw, 320px)",
                }}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {toggles.map((toggle) => {
              const baseClasses =
                "group hover-shift relative overflow-hidden rounded-full px-6 py-2 text-[0.7rem] uppercase tracking-[0.3em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200/50";
              const activeClasses =
                "border border-cyan-100/60 bg-cyan-400/20 text-cyan-50 shadow-[0_22px_70px_-32px_rgba(34,211,238,0.9)]";
              const inactiveClasses =
                "border border-white/15 bg-white/[0.06] text-slate-200/70 hover:border-cyan-100/40 hover:text-cyan-100";

              return (
                <button
                  key={toggle.label}
                  type="button"
                  className={`${baseClasses} ${
                    toggle.active ? activeClasses : inactiveClasses
                  }`}
                >
                  <span className="relative z-10">{toggle.label}</span>
                  <span className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-cyan-400/20 via-transparent to-sky-500/15 opacity-0 transition duration-300 group-hover:opacity-100" />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
