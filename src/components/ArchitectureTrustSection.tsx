import {
  ARCHITECTURE_LAYERS,
  CAMPUS_BENEFITS,
  FUTURE_SCOPE,
  TRUST_PILLARS,
} from '../data/campusXData';

export default function ArchitectureTrustSection() {
  return (
    <section id="architecture" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        {/* System Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
              05 · Architecture &amp; Trust
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Clean three-layer engineering designed for real campuses.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Campus X avoids bloated infrastructure. A modular web interface, role-aware API
              layer, and unified campus data store make deployments fast to maintain and straightforward
              to expand across departments and colleges.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {ARCHITECTURE_LAYERS.map((item) => (
              <div
                key={item.layer}
                className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="max-w-xl">
                  <p className="font-display text-lg font-bold text-slate-900">{item.layer}</p>
                  <p className="mt-1 text-xs font-medium text-[#0F766E]">{item.role}</p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.details}</p>
                </div>
                <p className="font-mono text-xs text-slate-500 sm:text-right shrink-0 max-w-52 leading-relaxed">
                  {item.stack}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust, Benefits, Future Scope */}
        <div className="mt-16 pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <p className="font-mono text-xs font-medium text-[#0F766E]">Governance</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
              Trust &amp; Safety
            </h3>
            <ul className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80">
              {TRUST_PILLARS.map((item) => (
                <li key={item} className="py-3 text-sm text-slate-700 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-medium text-[#0F766E]">Measured Value</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
              Student &amp; College Benefits
            </h3>
            <ul className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80">
              {CAMPUS_BENEFITS.map((item) => (
                <li key={item} className="py-3 text-sm text-slate-700 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-medium text-[#0F766E]">Expansion</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
              Future Scope
            </h3>
            <ul className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80">
              {FUTURE_SCOPE.map((item) => (
                <li key={item} className="py-3 text-sm text-slate-700 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
