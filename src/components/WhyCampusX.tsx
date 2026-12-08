import { PROBLEM_POINTS, VISION_CHAIN } from '../data/campusXData';

export default function WhyCampusX() {
  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
            01 · Why Campus X
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Built to replace fragmented student channels with one dependable system.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Students spend their first weeks and every exam season piecing together accommodation
            leads, campus notices, placement cutoffs, and repair updates across dozens of informal
            groups.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Problem Column */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-rose-700 tracking-wide">
                The Problem Today
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                Critical student information is scattered and unverified.
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Everyday essentials are split across personal contacts, local brokers, social media
                threads, and disconnected department noticeboards.
              </p>

              <ul className="mt-6 divide-y divide-slate-100">
                {PROBLEM_POINTS.map((point, idx) => (
                  <li key={point} className="py-3.5 flex items-start gap-3.5">
                    <span className="font-mono text-xs text-rose-700 tabular-nums pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-slate-700 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500">
              Result: Lost time, higher living expenses, unresolved campus complaints, and missed opportunities.
            </p>
          </div>

          {/* Vision Column */}
          <div className="lg:col-span-6 bg-[#0E172A] text-white border border-slate-800 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#5EEAD4] tracking-wide">
                The Campus X Vision
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                A trusted digital campus connecting students, seniors, and administration.
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Every daily workflow follows one structured loop so students spend less time
                searching and colleges resolve operational needs faster.
              </p>

              <ol className="mt-6 divide-y divide-white/10">
                {VISION_CHAIN.map((item) => (
                  <li key={item.step} className="py-3.5 flex items-start gap-4">
                    <span className="font-mono text-xs text-[#5EEAD4] tabular-nums pt-0.5 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-300">
              Student-first design: simple actions, clear information, verified content.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
