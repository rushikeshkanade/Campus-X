import { USER_JOURNEY_STEPS, WORKFLOW_EXAMPLES } from '../data/campusXData';

export default function JourneySection() {
  return (
    <section id="journey" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
              04 · Simple User Journey
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Intentionally simple workflows that students understand without training.
            </h2>
          </div>
          <p className="text-sm font-medium text-slate-700 whitespace-nowrap">
            Consistent pattern: Find → Understand → Act → Update
          </p>
        </div>

        {/* Six-Step Universal Journey */}
        <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 border-t border-b border-slate-200 py-8">
          {USER_JOURNEY_STEPS.map((step) => (
            <li key={step.num} className="flex flex-col">
              <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                {step.num}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                {step.label}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>

        {/* Three Concrete End-to-End Examples */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {WORKFLOW_EXAMPLES.map((wf) => (
            <div
              key={wf.title}
              className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-7 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">{wf.title}</h3>
                <p className="mt-3 font-mono text-xs text-[#0F766E] leading-relaxed">
                  {wf.steps.join(' → ')}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-slate-200/80 text-sm text-slate-600 leading-relaxed">
                {wf.outcome}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
