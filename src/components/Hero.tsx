import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DemoTabId } from '../data/campusXData';

interface HeroProps {
  onLaunchDemo: (tab?: DemoTabId) => void;
  onJumpToPilot: () => void;
  liveCounts: {
    stayCount: number;
    openIssues: number;
    exchangeAvailable: number;
    verifiedDrives: number;
  };
}

export default function Hero({ onLaunchDemo, onJumpToPilot, liveCounts }: HeroProps) {
  const quickLaunchItems: {
    tab: DemoTabId;
    index: string;
    label: string;
    meta: string;
    stat: string;
  }[] = [
    {
      tab: 'stay',
      index: '01',
      label: 'Stay & Food Finder',
      meta: 'PGs · Rooms · Flats · Mess',
      stat: `${liveCounts.stayCount} verified`,
    },
    {
      tab: 'pulse',
      index: '02',
      label: 'CollegePulse',
      meta: 'Campus issue reporting & tracking',
      stat: `${liveCounts.openIssues} active tickets`,
    },
    {
      tab: 'exchange',
      index: '03',
      label: 'Student Exchange',
      meta: 'Calculators · Textbooks · Lab gear',
      stat: `${liveCounts.exchangeAvailable} available`,
    },
    {
      tab: 'placements',
      index: '04',
      label: 'Placement Hub',
      meta: 'Verified drives & eligibility filters',
      stat: `${liveCounts.verifiedDrives} open drives`,
    },
    {
      tab: 'hub',
      index: '05',
      label: 'College Hub & Community',
      meta: 'Official circulars · Contacts · Seniors',
      stat: 'Live directory',
    },
  ];

  return (
    <section id="top" className="bg-[#0B1324] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Focal Copy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#5EEAD4] tracking-wide mb-5">
                Campus X · One App for Students &amp; College
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08] max-w-2xl"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.75rem)' }}
              >
                One organized campus ecosystem for every student need.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl tracking-[0.01em]">
                Campus X replaces scattered chat groups and unverified listings with a single
                college-verified platform for accommodation, daily messes, campus issue tracking,
                student exchange, official notices, placements, and peer mentorship.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onLaunchDemo('stay')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Interactive Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onJumpToPilot}
                  className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-slate-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#5EEAD4] cursor-pointer"
                >
                  <span>Bring Campus X to Your College</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-xs font-medium text-slate-400 tracking-wide">
                Accommodation · Food · Campus Services · Marketplace · College Hub · Placements · Community
              </p>
            </div>
          </div>

          {/* Right Architectural Interactive Module Directory */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 bg-[#111C33] border border-white/12 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-white">
                      Interactive Campus Workspace
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Select any module to launch its live preview below
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#5EEAD4] tabular-nums whitespace-nowrap shrink-0">
                    7 Modules
                  </span>
                </div>

                <div className="divide-y divide-white/8 mt-2">
                  {quickLaunchItems.map((item) => (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => onLaunchDemo(item.tab)}
                      className="w-full py-3.5 flex items-center justify-between gap-4 text-left group hover:bg-white/[0.03] -mx-2 px-2 rounded-lg transition-colors duration-150 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                            {item.index}
                          </span>
                          <span className="text-sm font-semibold text-white group-hover:text-[#5EEAD4] transition-colors truncate">
                            {item.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 pl-6 truncate">
                          {item.meta}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap">
                          {item.stat}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#5EEAD4] transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Consistent pattern across every module</span>
                <span className="font-medium text-slate-200 whitespace-nowrap">
                  Find → Act → Update
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-mono text-xs text-[#5EEAD4] tabular-nums">01 · Unified Access</p>
            <p className="mt-2 font-display text-lg font-semibold text-white">
              College Email Verified
            </p>
            <p className="mt-1 text-sm text-slate-400 leading-relaxed">
              Every listing, notice, and peer exchange stays restricted to verified students and campus staff.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#5EEAD4] tabular-nums">02 · Stay &amp; Food</p>
            <p className="mt-2 font-display text-lg font-semibold text-white">
              Rent &amp; Distance Filters
            </p>
            <p className="mt-1 text-sm text-slate-400 leading-relaxed">
              Compare nearby PGs, shared flats, rooms, and student messes by budget and walking distance.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#5EEAD4] tabular-nums">03 · CollegePulse</p>
            <p className="mt-2 font-display text-lg font-semibold text-white">
              Trackable Campus Fixes
            </p>
            <p className="mt-1 text-sm text-slate-400 leading-relaxed">
              Log Wi-Fi, lab, classroom, or hostel issues once and follow resolution milestones openly.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#5EEAD4] tabular-nums">04 · Career &amp; Peer Hub</p>
            <p className="mt-2 font-display text-lg font-semibold text-white">
              Verified Drives &amp; Reuse
            </p>
            <p className="mt-1 text-sm text-slate-400 leading-relaxed">
              Match branch eligibility on placement drives and reuse senior textbooks and lab equipment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
