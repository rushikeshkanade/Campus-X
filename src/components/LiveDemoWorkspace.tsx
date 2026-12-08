import { FormEvent, useMemo, useState } from 'react';
import {
  Bell,
  Check,
  ChevronRight,
  Plus,
  Search,
  ThumbsUp,
  X,
} from 'lucide-react';
import {
  CAMPUS_CONTACTS,
  CampusIssue,
  COMMUNITY_POSTS,
  DemoNotification,
  DemoTabId,
  ExchangeItem,
  IssueStatus,
  OFFICIAL_NOTICES,
  PlacementDrive,
  StayListing,
} from '../data/campusXData';

interface LiveDemoWorkspaceProps {
  activeTab: DemoTabId;
  onTabChange: (tab: DemoTabId) => void;
  stays: StayListing[];
  issues: CampusIssue[];
  onAddIssue: (issue: Omit<CampusIssue, 'id' | 'reportedAt' | 'status' | 'assignedTo' | 'upvotes'>) => void;
  onUpvoteIssue: (id: string) => void;
  onAdvanceIssueStatus: (id: string) => void;
  exchangeItems: ExchangeItem[];
  onAddExchangeItem: (item: Omit<ExchangeItem, 'id' | 'postedAt' | 'status'>) => void;
  onToggleExchangeSold: (id: string) => void;
  drives: PlacementDrive[];
  onToggleApplyDrive: (id: string) => void;
  notifications: DemoNotification[];
  onMarkNotificationsRead: () => void;
  onPushNotification: (module: string, message: string) => void;
}

const DEMO_TABS: { id: DemoTabId; label: string }[] = [
  { id: 'stay', label: 'Stay & Food' },
  { id: 'pulse', label: 'CollegePulse' },
  { id: 'exchange', label: 'Student Exchange' },
  { id: 'placements', label: 'Placement Hub' },
  { id: 'hub', label: 'College Hub & Community' },
];

const STATUS_STYLE: Record<IssueStatus, string> = {
  Submitted: 'text-slate-700',
  'Under Review': 'text-amber-700',
  'In Progress': 'text-[#0F766E]',
  Resolved: 'text-emerald-700',
};

export default function LiveDemoWorkspace({
  activeTab,
  onTabChange,
  stays,
  issues,
  onAddIssue,
  onUpvoteIssue,
  onAdvanceIssueStatus,
  exchangeItems,
  onAddExchangeItem,
  onToggleExchangeSold,
  drives,
  onToggleApplyDrive,
  notifications,
  onMarkNotificationsRead,
  onPushNotification,
}: LiveDemoWorkspaceProps) {
  // Notification panel toggle
  const [showAlerts, setShowAlerts] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  // Stay & Food state
  const [stayType, setStayType] = useState<'All' | StayListing['type']>('All');
  const [maxRent, setMaxRent] = useState<number>(8500);
  const [stayQuery, setStayQuery] = useState('');
  const [selectedStayId, setSelectedStayId] = useState<string>(stays[0]?.id ?? '');
  const [contactedStays, setContactedStays] = useState<Record<string, boolean>>({});
  const [visitNote, setVisitNote] = useState('');

  // CollegePulse state
  const [issueStatusFilter, setIssueStatusFilter] = useState<'All' | IssueStatus>('All');
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [newIssueCategory, setNewIssueCategory] = useState<CampusIssue['category']>('Wi-Fi');
  const [newIssueTitle, setNewIssueTitle] = useState('');
  const [newIssueLocation, setNewIssueLocation] = useState('');
  const [newIssueDescription, setNewIssueDescription] = useState('');
  const [issueError, setIssueError] = useState('');

  // Exchange state
  const [exchangeCategory, setExchangeCategory] = useState<'All' | ExchangeItem['category']>('All');
  const [hideSold, setHideSold] = useState(false);
  const [showExchangeForm, setShowExchangeForm] = useState(false);
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<ExchangeItem['category']>('Textbooks');
  const [newItemCondition, setNewItemCondition] = useState<ExchangeItem['condition']>('Good');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [exchangeError, setExchangeError] = useState('');
  const [reservedItems, setReservedItems] = useState<Record<string, boolean>>({});

  // Placements state
  const [studentCgpa, setStudentCgpa] = useState<string>('7.6');
  const [studentBranch, setStudentBranch] = useState<string>('CSE');

  // College Hub sub-view state
  const [hubView, setHubView] = useState<'notices' | 'contacts' | 'community'>('notices');
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const filteredStays = useMemo(() => {
    return stays.filter((item) => {
      if (stayType !== 'All' && item.type !== stayType) return false;
      if (item.pricePerMonth > maxRent) return false;
      if (stayQuery.trim()) {
        const q = stayQuery.toLowerCase();
        const match =
          item.name.toLowerCase().includes(q) ||
          item.area.toLowerCase().includes(q) ||
          item.facilities.some((f) => f.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [stays, stayType, maxRent, stayQuery]);

  const activeStay =
    filteredStays.find((s) => s.id === selectedStayId) ?? filteredStays[0] ?? null;

  const filteredIssues = useMemo(() => {
    if (issueStatusFilter === 'All') return issues;
    return issues.filter((issue) => issue.status === issueStatusFilter);
  }, [issues, issueStatusFilter]);

  const filteredExchange = useMemo(() => {
    return exchangeItems.filter((item) => {
      if (exchangeCategory !== 'All' && item.category !== exchangeCategory) return false;
      if (hideSold && item.status === 'Sold') return false;
      return true;
    });
  }, [exchangeItems, exchangeCategory, hideSold]);

  const parsedCgpa = Number.parseFloat(studentCgpa) || 0;

  const handleStayContact = (stay: StayListing) => {
    setContactedStays((prev) => ({ ...prev, [stay.id]: true }));
    onPushNotification(
      'Stay & Food',
      `Visit inquiry sent to ${stay.ownerName} for ${stay.name} (${stay.type}).`
    );
    setVisitNote('');
  };

  const handleIssueSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newIssueTitle.trim() || !newIssueLocation.trim()) {
      setIssueError('Please enter both a short issue title and campus location.');
      return;
    }
    setIssueError('');
    onAddIssue({
      category: newIssueCategory,
      title: newIssueTitle.trim(),
      location: newIssueLocation.trim(),
      reportedBy: 'You (Verified Student)',
      description:
        newIssueDescription.trim() ||
        'Submitted through Campus X CollegePulse interactive workspace.',
    });
    setNewIssueTitle('');
    setNewIssueLocation('');
    setNewIssueDescription('');
    setShowIssueForm(false);
  };

  const handleExchangeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(newItemPrice);
    if (!newItemTitle.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setExchangeError('Enter an item title and a valid rupee price.');
      return;
    }
    setExchangeError('');
    onAddExchangeItem({
      title: newItemTitle.trim(),
      category: newItemCategory,
      condition: newItemCondition,
      price: Math.round(numericPrice),
      originalPrice: Math.round(numericPrice * 1.85),
      seller: 'You (Verified Student)',
      department: `${studentBranch} · Campus Member`,
      notes: 'Available for on-campus pickup near Central Library.',
    });
    setNewItemTitle('');
    setNewItemPrice('');
    setShowExchangeForm(false);
  };

  const handleCopyContact = (label: string, value: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedContact(label);
    setTimeout(() => setCopiedContact(null), 2000);
  };

  return (
    <section id="demo" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
              03 · Interactive Product Preview
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Experience the Campus X student workflow firsthand.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Filter nearby PGs and messes, log a live CollegePulse ticket, list or reserve used study
            items, and check placement drive eligibility—all saved locally in your browser.
          </p>
        </div>

        {/* Interactive Application Shell */}
        <div className="mt-10 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          {/* App Top Toolbar */}
          <div className="px-6 py-4 bg-[#0E172A] text-white flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-display font-bold text-base tracking-tight whitespace-nowrap shrink-0">
                Campus X Student Portal
              </span>
              <span className="text-slate-500 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="text-xs text-slate-300 hidden sm:inline truncate">
                Verified Demo Session · student@campus.edu
              </span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowAlerts((prev) => !prev);
                  if (!showAlerts && unreadCount > 0) {
                    onMarkNotificationsRead();
                  }
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-white/8 hover:bg-white/14 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Notifications</span>
                <span className="font-mono tabular-nums text-[#5EEAD4]">({unreadCount})</span>
              </button>

              {showAlerts && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-slate-900 border border-slate-200 rounded-xl shadow-lg z-30 p-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <p className="text-sm font-semibold text-slate-900">Campus X Alerts</p>
                    <button
                      type="button"
                      onClick={() => setShowAlerts(false)}
                      aria-label="Close notifications"
                      className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                    {notifications.map((nf) => (
                      <div key={nf.id} className="py-3">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-semibold text-[#0F766E]">{nf.module}</span>
                          <span className="font-mono tabular-nums">{nf.time}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-700 leading-relaxed">{nf.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Segmented Module Tabs */}
          <div
            role="tablist"
            aria-label="Campus X Modules"
            className="px-6 py-3 bg-[#F8FAFC] border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto"
          >
            {DEMO_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0E172A] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: STAY & FOOD FINDER */}
          {activeTab === 'stay' && (
            <div className="p-6 lg:p-8">
              {/* Filter Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'PG', 'Room', 'Flat', 'Mess'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setStayType(type)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        stayType === type
                          ? 'bg-[#0D9488] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                      }`}
                    >
                      {type === 'All' ? 'All Options' : type}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={stayQuery}
                      onChange={(e) => setStayQuery(e.target.value)}
                      placeholder="Search area or facility..."
                      className="pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 w-full sm:w-56"
                    />
                  </div>

                  <label className="flex items-center gap-3 text-xs text-slate-600 whitespace-nowrap">
                    <span>
                      Max Rent:{' '}
                      <strong className="font-mono text-slate-900 tabular-nums">
                        ₹{maxRent.toLocaleString('en-IN')}/mo
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={3000}
                      max={8500}
                      step={500}
                      value={maxRent}
                      onChange={(e) => setMaxRent(Number(e.target.value))}
                      className="w-28 accent-[#0D9488] cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Listings + Detail Split */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
                  {filteredStays.length === 0 ? (
                    <div className="py-10 text-center">
                      <p className="text-sm font-medium text-slate-800">
                        No verified listings match your current filters.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setStayType('All');
                          setMaxRent(8500);
                          setStayQuery('');
                        }}
                        className="mt-3 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </div>
                  ) : (
                    filteredStays.map((stay) => {
                      const isSelected = activeStay?.id === stay.id;
                      return (
                        <button
                          key={stay.id}
                          type="button"
                          onClick={() => setSelectedStayId(stay.id)}
                          className={`w-full text-left py-4 px-3 transition-colors flex items-start justify-between gap-4 cursor-pointer ${
                            isSelected ? 'bg-[#F0FDFA]' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500">
                              <span className="font-semibold text-[#0F766E]">{stay.type}</span>
                              <span aria-hidden="true"> · </span>
                              <span>{stay.area}</span>
                              <span aria-hidden="true"> · </span>
                              <span className="font-mono tabular-nums">{stay.distanceKm} km from gate</span>
                            </p>
                            <p className="mt-1 font-display text-base font-bold text-slate-900">
                              {stay.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-600">
                              {stay.facilities.join(' · ')}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                              ₹{stay.pricePerMonth.toLocaleString('en-IN')}
                              <span className="text-xs font-normal text-slate-500">/mo</span>
                            </p>
                            <p className="mt-1 text-xs text-slate-600">{stay.availability}</p>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Right Details & Owner Contact Pane */}
                <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6">
                  {activeStay ? (
                    <div>
                      <p className="text-xs text-slate-500">
                        {activeStay.type} · {activeStay.occupancy} · Verified by {activeStay.verifiedBy}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                        {activeStay.name}
                      </h3>
                      <p className="mt-1 font-mono text-lg font-semibold text-[#0F766E] tabular-nums">
                        ₹{activeStay.pricePerMonth.toLocaleString('en-IN')} / month{' '}
                        <span className="text-xs font-sans font-normal text-slate-500">
                          · {activeStay.distanceKm} km from campus gate
                        </span>
                      </p>

                      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                        {activeStay.notes}
                      </p>

                      <div className="mt-5 pt-4 border-t border-slate-200">
                        <p className="text-xs font-semibold text-slate-900">Included Facilities</p>
                        <p className="mt-1.5 text-sm text-slate-600">
                          {activeStay.facilities.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200">
                        <p className="text-xs font-semibold text-slate-900">Verified Owner Contact</p>
                        <p className="mt-1 text-sm text-slate-800">{activeStay.ownerName}</p>
                        <p className="font-mono text-xs text-slate-600 tabular-nums mt-0.5">
                          {activeStay.ownerContact}
                        </p>
                      </div>

                      {contactedStays[activeStay.id] ? (
                        <div className="mt-6 p-4 bg-white border border-emerald-200 rounded-lg text-sm text-emerald-800 flex items-start gap-2.5">
                          <Check className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>
                            Visit request logged with {activeStay.ownerName}. Check Notifications for confirmation.
                          </span>
                        </div>
                      ) : (
                        <div className="mt-6 space-y-3">
                          <input
                            type="text"
                            value={visitNote}
                            onChange={(e) => setVisitNote(e.target.value)}
                            placeholder="Preferred visit day or move-in month (optional)"
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400"
                          />
                          <button
                            type="button"
                            onClick={() => handleStayContact(activeStay)}
                            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                          >
                            Contact Owner &amp; Schedule Visit
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">
                      Select any PG, flat, room, or mess listing to inspect details and contact the owner.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COLLEGEPULSE ISSUE TRACKER */}
          {activeTab === 'pulse' && (
            <div className="p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'Submitted', 'Under Review', 'In Progress', 'Resolved'] as const).map(
                    (status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setIssueStatusFilter(status)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          issueStatusFilter === status
                            ? 'bg-[#0D9488] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                        }`}
                      >
                        {status}
                      </button>
                    )
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowIssueForm((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showIssueForm ? 'Close Form' : 'Report Campus Issue'}</span>
                </button>
              </div>

              {showIssueForm && (
                <form
                  onSubmit={handleIssueSubmit}
                  className="mt-6 p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Log a New CollegePulse Ticket
                    </h3>
                    <span className="text-xs text-slate-500">Submit → Track → Resolve</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Category
                      </label>
                      <select
                        value={newIssueCategory}
                        onChange={(e) =>
                          setNewIssueCategory(e.target.value as CampusIssue['category'])
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                      >
                        <option value="Wi-Fi">Wi-Fi</option>
                        <option value="Classroom">Classroom</option>
                        <option value="Lab">Lab</option>
                        <option value="Cleanliness">Cleanliness</option>
                        <option value="Canteen">Canteen</option>
                        <option value="Library">Library</option>
                        <option value="Transport">Transport</option>
                        <option value="Academic">Academic</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Exact Location
                      </label>
                      <input
                        type="text"
                        value={newIssueLocation}
                        onChange={(e) => setNewIssueLocation(e.target.value)}
                        placeholder="e.g., Block A · Room 302"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Issue Summary
                      </label>
                      <input
                        type="text"
                        value={newIssueTitle}
                        onChange={(e) => setNewIssueTitle(e.target.value)}
                        placeholder="e.g., Fan regulator damaged"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Additional Details (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={newIssueDescription}
                      onChange={(e) => setNewIssueDescription(e.target.value)}
                      placeholder="Describe impact or when the issue started..."
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    />
                  </div>

                  {issueError && <p className="text-xs font-medium text-rose-700">{issueError}</p>}

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Ticket
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowIssueForm(false)}
                      className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                {filteredIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        <span className="font-mono font-medium text-slate-700 tabular-nums">
                          {issue.id}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{issue.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{issue.location}</span>
                        <span aria-hidden="true"> · </span>
                        <span className={`font-semibold ${STATUS_STYLE[issue.status]}`}>
                          Status: {issue.status}
                        </span>
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                        {issue.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {issue.description}
                      </p>
                      <p className="mt-2 text-xs text-slate-500">
                        Reported by {issue.reportedBy} · {issue.reportedAt} · Assigned to{' '}
                        {issue.assignedTo}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpvoteIssue(issue.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span className="font-mono tabular-nums">{issue.upvotes}</span>
                      </button>

                      {issue.status !== 'Resolved' && (
                        <button
                          type="button"
                          onClick={() => onAdvanceIssueStatus(issue.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0F766E] border border-slate-200 hover:bg-[#F0FDFA] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Advance Stage</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: STUDENT EXCHANGE MARKETPLACE */}
          {activeTab === 'exchange' && (
            <div className="p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'Calculator', 'Instruments', 'Textbooks', 'Lab Gear'] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setExchangeCategory(cat)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          exchangeCategory === cat
                            ? 'bg-[#0D9488] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hideSold}
                      onChange={(e) => setHideSold(e.target.checked)}
                      className="accent-[#0D9488]"
                    />
                    <span>Available only</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowExchangeForm((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{showExchangeForm ? 'Close Listing Form' : 'List Used Item'}</span>
                  </button>
                </div>
              </div>

              {showExchangeForm && (
                <form
                  onSubmit={handleExchangeSubmit}
                  className="mt-6 p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-4"
                >
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Post an Approved Campus Study Item
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Item Name
                      </label>
                      <input
                        type="text"
                        value={newItemTitle}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        placeholder="e.g., Engineering Drawing Kit"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Category
                      </label>
                      <select
                        value={newItemCategory}
                        onChange={(e) =>
                          setNewItemCategory(e.target.value as ExchangeItem['category'])
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                      >
                        <option value="Calculator">Calculator</option>
                        <option value="Instruments">Instruments</option>
                        <option value="Textbooks">Textbooks</option>
                        <option value="Lab Gear">Lab Gear</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        min={50}
                        value={newItemPrice}
                        onChange={(e) => setNewItemPrice(e.target.value)}
                        placeholder="350"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 font-mono tabular-nums"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-xs text-slate-700">
                      <span>Condition:</span>
                      {(['Like New', 'Good', 'Lightly Used'] as const).map((cond) => (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => setNewItemCondition(cond)}
                          className={`px-2.5 py-1 rounded-md cursor-pointer ${
                            newItemCondition === cond
                              ? 'bg-[#0D9488] text-white'
                              : 'bg-white border border-slate-200 text-slate-700'
                          }`}
                        >
                          {cond}
                        </button>
                      ))}
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                    >
                      Publish Listing
                    </button>
                  </div>
                  {exchangeError && (
                    <p className="text-xs font-medium text-rose-700">{exchangeError}</p>
                  )}
                </form>
              )}

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredExchange.map((item) => {
                  const isReserved = Boolean(reservedItems[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                          <span>
                            {item.category} · {item.condition} · {item.postedAt}
                          </span>
                          <span
                            className={`font-semibold ${
                              item.status === 'Sold' ? 'text-slate-500' : 'text-[#0F766E]'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.notes}</p>
                        <p className="mt-3 text-xs text-slate-500">
                          Listed by {item.seller} · {item.department}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                        <div className="font-mono tabular-nums">
                          <span className="text-lg font-semibold text-slate-900">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                          <span className="ml-2 text-xs text-slate-400 line-through">
                            ₹{item.originalPrice.toLocaleString('en-IN')}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleExchangeSold(item.id)}
                            className="px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {item.status === 'Sold' ? 'Relist Item' : 'Mark Sold'}
                          </button>
                          {item.status === 'Available' && (
                            <button
                              type="button"
                              disabled={isReserved}
                              onClick={() => {
                                setReservedItems((prev) => ({ ...prev, [item.id]: true }));
                                onPushNotification(
                                  'Student Exchange',
                                  `Pickup request sent to ${item.seller} for ${item.title}.`
                                );
                              }}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                                isReserved
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : 'bg-[#0D9488] hover:bg-[#0F766E] text-white'
                              }`}
                            >
                              {isReserved ? 'Requested' : 'Request Pickup'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: PLACEMENT HUB */}
          {activeTab === 'placements' && (
            <div className="p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Check Your Live Drive Eligibility
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Verified company drives published directly by the Training &amp; Placement Cell
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <span>Your CGPA</span>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step={0.1}
                      value={studentCgpa}
                      onChange={(e) => setStudentCgpa(e.target.value)}
                      className="w-20 px-2.5 py-1.5 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900"
                    />
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <span>Branch</span>
                    <select
                      value={studentBranch}
                      onChange={(e) => setStudentBranch(e.target.value)}
                      className="px-2.5 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    >
                      {['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE'].map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                {drives.map((drive) => {
                  const meetsCgpa = parsedCgpa >= drive.minCgpa;
                  const meetsBranch = drive.branches.includes(studentBranch);
                  const isEligible = meetsCgpa && meetsBranch;

                  return (
                    <div
                      key={drive.id}
                      className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">
                          <span className="font-semibold text-slate-700">{drive.type}</span>
                          <span aria-hidden="true"> · </span>
                          <span>Min CGPA {drive.minCgpa.toFixed(1)}</span>
                          <span aria-hidden="true"> · </span>
                          <span>Branches: {drive.branches.join(', ')}</span>
                          <span aria-hidden="true"> · </span>
                          <span
                            className={`font-semibold ${
                              isEligible ? 'text-[#0F766E]' : 'text-amber-700'
                            }`}
                          >
                            {isEligible
                              ? 'Eligible to Apply'
                              : !meetsBranch
                                ? `Branch mismatch (${studentBranch})`
                                : `Requires ${drive.minCgpa.toFixed(1)}+ CGPA`}
                          </span>
                        </p>

                        <h4 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                          {drive.company} — {drive.role}
                        </h4>

                        <p className="mt-1.5 text-xs text-slate-600">
                          Prep focus: {drive.prepTopics.join(' · ')}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-5 shrink-0">
                        <div className="text-left lg:text-right">
                          <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                            {drive.ctc}
                          </p>
                          <p className="text-xs text-slate-500">Closes {drive.deadline}</p>
                        </div>

                        <button
                          type="button"
                          disabled={!isEligible && !drive.applied}
                          onClick={() => onToggleApplyDrive(drive.id)}
                          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                            drive.applied
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : isEligible
                                ? 'bg-[#0D9488] hover:bg-[#0F766E] text-white'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {drive.applied ? 'Applied · Reminder Active' : 'Apply & Set Reminder'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: COLLEGE HUB & COMMUNITY */}
          {activeTab === 'hub' && (
            <div className="p-6 lg:p-8">
              <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-200">
                {(
                  [
                    { id: 'notices', label: 'Official Notices' },
                    { id: 'contacts', label: 'Department Contacts' },
                    { id: 'community', label: 'Student Community' },
                  ] as const
                ).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setHubView(sub.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      hubView === sub.id
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              {hubView === 'notices' && (
                <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                  {OFFICIAL_NOTICES.map((notice) => (
                    <div key={notice.id} className="py-5">
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-[#0F766E]">{notice.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{notice.department}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono tabular-nums">{notice.date}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                        {notice.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {notice.summary}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {hubView === 'contacts' && (
                <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                  {CAMPUS_CONTACTS.map((contact) => (
                    <div
                      key={contact.department}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-slate-900">
                          {contact.department}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {contact.person} · {contact.hours}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-slate-700 tabular-nums">
                          {contact.extension}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyContact(contact.department, contact.extension)}
                          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {copiedContact === contact.department ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {hubView === 'community' && (
                <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                  {COMMUNITY_POSTS.map((post) => (
                    <div key={post.id} className="py-5">
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-[#0F766E]">{post.topic}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.author}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.yearBranch}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.postedAt}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                        {post.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{post.summary}</p>
                      <p className="mt-2 font-mono text-xs text-slate-500 tabular-nums">
                        {post.replies} verified student replies
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
