import { ArrowUpRight } from 'lucide-react';
import { CORE_MODULES, DemoTabId } from '../data/campusXData';

interface ModulesShowcaseProps {
  onOpenDemoTab: (tab: DemoTabId) => void;
}

export default function ModulesShowcase({ onOpenDemoTab }: ModulesShowcaseProps) {
  const featured = CORE_MODULES.slice(0, 2);
  const middleRow = CORE_MODULES.slice(2, 5);
  const bottomRow = CORE_MODULES.slice(5, 7);

  return (
    <section id="modules" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
              02 · Seven Core Modules
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Each module solves one clear everyday campus need.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Campus X starts with high-urgency student utilities—housing, food, and campus issue
            tracking—and extends into a complete daily academic and placement companion.
          </p>
        </div>

        {/* Row 1: Two Flagship Asymmetric-Weighted Feature Cards (6 + 6 cols) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {featured.map((mod) => (
            <article
              key={mod.id}
              className="lg:col-span-6 bg-[#F8FAFC] border border-slate-200 rounded-xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                  <span className="font-mono font-medium text-[#0F766E] tabular-nums">
                    {mod.number} · {mod.scope}
                  </span>
                  <span className="font-medium text-slate-600 whitespace-nowrap shrink-0">
                    {mod.workflow}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  {mod.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {mod.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5">
                  {mod.highlights.map((item) => (
                    <li key={item} className="text-sm text-slate-700 flex items-start gap-2.5">
                      <span className="text-[#0D9488] font-semibold shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {mod.demoTab && (
                <div className="mt-7 pt-5 border-t border-slate-200/80 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Interactive preview available</span>
                  <button
                    type="button"
                    onClick={() => onOpenDemoTab(mod.demoTab!)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#0B5D56] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Try {mod.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Row 2: Three Core Companion Modules (4 + 4 + 4 cols) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {middleRow.map((mod) => (
            <article
              key={mod.id}
              className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs text-slate-500 tabular-nums">
                  {mod.number} · {mod.scope}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                  {mod.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{mod.summary}</p>

                <ul className="mt-5 space-y-2 pt-4 border-t border-slate-100">
                  {mod.highlights.map((item) => (
                    <li key={item} className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                      <span className="text-slate-400 shrink-0" aria-hidden="true">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {mod.demoTab && (
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenDemoTab(mod.demoTab!)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-[#0F766E] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Open in Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Row 3: Asymmetric 7 + 5 Split for Community & Smart Notifications */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {bottomRow.map((mod, idx) => (
            <article
              key={mod.id}
              className={`${
                idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
              } bg-[#F8FAFC] border border-slate-200 rounded-xl p-7 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                  <span className="font-mono tabular-nums">
                    {mod.number} · {mod.scope}
                  </span>
                  <span className="text-slate-600 font-medium whitespace-nowrap shrink-0">
                    {mod.workflow}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                  {mod.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{mod.summary}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-600">
                  {mod.highlights[0]}
                </p>
                {mod.demoTab && (
                  <button
                    type="button"
                    onClick={() => onOpenDemoTab(mod.demoTab!)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:text-[#0B5D56] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Community</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
