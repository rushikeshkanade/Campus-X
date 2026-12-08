import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { ROADMAP_PHASES } from '../data/campusXData';

interface RoadmapPilotSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function RoadmapPilotSection({ onNavigate }: RoadmapPilotSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [role, setRole] = useState('Student Council');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim() || !college.trim()) {
      setError('Please enter your full name and college or university name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid college or work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Phased Rollout Roadmap */}
      <section id="roadmap" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
              06 · Phased Rollout Plan
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Start with a focused campus core, then expand module by module.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Campus X launches quickly with high-demand housing and food listings before layering
              issue tracking, student exchange, placements, and multi-campus analytics.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {ROADMAP_PHASES.map((phase, idx) => (
              <div
                key={phase.phase}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                    0{idx + 1} · {phase.phase}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {phase.name}
                  </h3>
                  <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4">
                    {phase.items.map((item) => (
                      <li key={item} className="text-xs text-slate-600 leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot Lead Capture Section */}
      <section id="pilot" className="py-20 lg:py-24 bg-[#0B1324] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium text-[#5EEAD4]">
                Launch Campus X at Your Institution
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Turn a fragmented student experience into one connected campus platform.
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Whether you represent a student council, training and placement cell, or college
                administration, Campus X deploys in modular phases tailored to your campus size.
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div>
                  <p className="font-mono text-xs text-[#5EEAD4]">Real Problem</p>
                  <p className="mt-1.5 text-sm text-slate-200">
                    Addresses everyday housing, food, and campus service friction.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#5EEAD4]">Modular Rollout</p>
                  <p className="mt-1.5 text-sm text-slate-200">
                    Deploy Stay &amp; Food first, then enable CollegePulse and Placements.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#5EEAD4]">Scalable</p>
                  <p className="mt-1.5 text-sm text-slate-200">
                    Built to grow from one department to multi-college networks.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#111C33] border border-white/12 rounded-xl p-7 sm:p-8">
                {submitted ? (
                  <div className="py-6">
                    <div className="w-10 h-10 rounded-lg bg-[#0D9488]/20 text-[#5EEAD4] flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      Pilot Request Received
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      Thank you, {name}. We have recorded your campus rollout inquiry for{' '}
                      <span className="text-white font-medium">{college}</span> ({role}) and will
                      reach out to <span className="font-mono text-xs text-[#5EEAD4]">{email}</span>{' '}
                      with onboarding details.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setCollege('');
                        setNotes('');
                      }}
                      className="mt-6 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/16 rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Campus Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <h3 className="font-display text-xl font-bold text-white">
                      Request a Campus X Pilot
                    </h3>
                    <p className="text-xs text-slate-400">
                      Share your institution details to schedule a live walkthrough for your campus.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label
                          htmlFor="pilot-name"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="pilot-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Aarav Mehta"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#0B1324] border border-white/15 rounded-lg text-white placeholder:text-slate-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="pilot-email"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          College Email
                        </label>
                        <input
                          id="pilot-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@college.edu"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#0B1324] border border-white/15 rounded-lg text-white placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="pilot-college"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          College / University Name
                        </label>
                        <input
                          id="pilot-college"
                          type="text"
                          value={college}
                          onChange={(e) => setCollege(e.target.value)}
                          placeholder="Institute of Engineering & Tech"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#0B1324] border border-white/15 rounded-lg text-white placeholder:text-slate-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="pilot-role"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Your Role
                        </label>
                        <select
                          id="pilot-role"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#0B1324] border border-white/15 rounded-lg text-white"
                        >
                          <option value="Student Council">Student Council</option>
                          <option value="College Administration">College Administration</option>
                          <option value="Training & Placement Cell">Training &amp; Placement Cell</option>
                          <option value="Student Lead">Student Lead</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="pilot-notes"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Priority Modules (Optional)
                      </label>
                      <textarea
                        id="pilot-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us whether you want to start with Stay & Food, CollegePulse, or the full Campus X suite."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0B1324] border border-white/15 rounded-lg text-white placeholder:text-slate-500"
                      />
                    </div>

                    {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                    >
                      Schedule Campus Walkthrough
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#080E1A] text-slate-400 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-white">Campus X</p>
            <p className="text-xs text-slate-400 mt-1">
              One App for Students &amp; College · Practical digital campus ecosystem
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs">
            {[
              { id: 'modules', label: 'Modules' },
              { id: 'demo', label: 'Live Demo' },
              { id: 'journey', label: 'User Journey' },
              { id: 'architecture', label: 'Architecture & Trust' },
              { id: 'roadmap', label: 'Roadmap' },
              { id: 'pilot', label: 'Request Pilot' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-slate-400 hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Campus X. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
