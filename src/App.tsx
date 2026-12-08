/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyCampusX from './components/WhyCampusX';
import ModulesShowcase from './components/ModulesShowcase';
import LiveDemoWorkspace from './components/LiveDemoWorkspace';
import JourneySection from './components/JourneySection';
import ArchitectureTrustSection from './components/ArchitectureTrustSection';
import RoadmapPilotSection from './components/RoadmapPilotSection';
import {
  CampusIssue,
  DemoNotification,
  DemoTabId,
  ExchangeItem,
  INITIAL_DRIVES,
  INITIAL_EXCHANGE_ITEMS,
  INITIAL_ISSUES,
  INITIAL_NOTIFICATIONS,
  INITIAL_STAY_LISTINGS,
  IssueStatus,
  PlacementDrive,
} from './data/campusXData';

const STORAGE_KEY = 'campus_x_demo_state_v1';

interface PersistedDemoState {
  issues: CampusIssue[];
  exchangeItems: ExchangeItem[];
  drives: PlacementDrive[];
  notifications: DemoNotification[];
}

function loadInitialState(): PersistedDemoState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;
      return {
        issues: Array.isArray(parsed.issues) && parsed.issues.length > 0 ? parsed.issues : INITIAL_ISSUES,
        exchangeItems:
          Array.isArray(parsed.exchangeItems) && parsed.exchangeItems.length > 0
            ? parsed.exchangeItems
            : INITIAL_EXCHANGE_ITEMS,
        drives: Array.isArray(parsed.drives) && parsed.drives.length > 0 ? parsed.drives : INITIAL_DRIVES,
        notifications:
          Array.isArray(parsed.notifications) && parsed.notifications.length > 0
            ? parsed.notifications
            : INITIAL_NOTIFICATIONS,
      };
    }
  } catch {
    // Fallback to initial seed data if localStorage is unavailable
  }
  return {
    issues: INITIAL_ISSUES,
    exchangeItems: INITIAL_EXCHANGE_ITEMS,
    drives: INITIAL_DRIVES,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

const NEXT_STATUS: Record<IssueStatus, IssueStatus> = {
  Submitted: 'Under Review',
  'Under Review': 'In Progress',
  'In Progress': 'Resolved',
  Resolved: 'Resolved',
};

const CATEGORY_OWNERS: Record<CampusIssue['category'], string> = {
  'Wi-Fi': 'Campus Network Cell',
  Classroom: 'AV & Classroom Maintenance',
  Lab: 'Department Lab Coordinator',
  Cleanliness: 'Estate & Hygiene Office',
  Canteen: 'Canteen Monitoring Committee',
  Library: 'Central Library Admin',
  Transport: 'Campus Transport Office',
  Academic: 'Academic Affairs Desk',
};

export default function App() {
  const [activeDemoTab, setActiveDemoTab] = useState<DemoTabId>('stay');
  const [state, setState] = useState<PersistedDemoState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLaunchDemo = (tab?: DemoTabId) => {
    if (tab) {
      setActiveDemoTab(tab);
    }
    scrollToSection('demo');
  };

  const pushNotification = (module: string, message: string) => {
    setState((prev) => ({
      ...prev,
      notifications: [
        {
          id: `nf-${Date.now()}`,
          module,
          message,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
  };

  const handleAddIssue = (
    payload: Omit<CampusIssue, 'id' | 'reportedAt' | 'status' | 'assignedTo' | 'upvotes'>
  ) => {
    const nextNum = 409 + state.issues.length;
    const ticketId = `CP-${nextNum}`;
    const created: CampusIssue = {
      ...payload,
      id: ticketId,
      reportedAt: 'Just now',
      status: 'Submitted',
      assignedTo: CATEGORY_OWNERS[payload.category],
      upvotes: 1,
    };

    setState((prev) => ({
      ...prev,
      issues: [created, ...prev.issues],
      notifications: [
        {
          id: `nf-${Date.now()}`,
          module: 'CollegePulse',
          message: `Ticket ${ticketId} (${payload.category}) logged and routed to ${created.assignedTo}.`,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
  };

  const handleUpvoteIssue = (id: string) => {
    setState((prev) => ({
      ...prev,
      issues: prev.issues.map((issue) =>
        issue.id === id ? { ...issue, upvotes: issue.upvotes + 1 } : issue
      ),
    }));
  };

  const handleAdvanceIssueStatus = (id: string) => {
    let updatedTicket: CampusIssue | null = null;
    setState((prev) => {
      const nextIssues = prev.issues.map((issue) => {
        if (issue.id !== id) return issue;
        const nextStatus = NEXT_STATUS[issue.status];
        updatedTicket = { ...issue, status: nextStatus };
        return updatedTicket;
      });
      const nextNotifications = updatedTicket
        ? [
            {
              id: `nf-${Date.now()}`,
              module: 'CollegePulse',
              message: `Ticket ${(updatedTicket as CampusIssue).id} updated to ${(updatedTicket as CampusIssue).status}.`,
              time: 'Just now',
              unread: true,
            },
            ...prev.notifications,
          ]
        : prev.notifications;

      return {
        ...prev,
        issues: nextIssues,
        notifications: nextNotifications,
      };
    });
  };

  const handleAddExchangeItem = (
    payload: Omit<ExchangeItem, 'id' | 'postedAt' | 'status'>
  ) => {
    const newItem: ExchangeItem = {
      ...payload,
      id: `EX-${Date.now().toString().slice(-3)}`,
      postedAt: 'Just now',
      status: 'Available',
    };
    setState((prev) => ({
      ...prev,
      exchangeItems: [newItem, ...prev.exchangeItems],
      notifications: [
        {
          id: `nf-${Date.now()}`,
          module: 'Student Exchange',
          message: `Listed "${payload.title}" at ₹${payload.price.toLocaleString('en-IN')} on campus marketplace.`,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
  };

  const handleToggleExchangeSold = (id: string) => {
    setState((prev) => ({
      ...prev,
      exchangeItems: prev.exchangeItems.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Sold' ? 'Available' : 'Sold' }
          : item
      ),
    }));
  };

  const handleToggleApplyDrive = (id: string) => {
    setState((prev) => {
      const target = prev.drives.find((d) => d.id === id);
      const nextApplied = target ? !target.applied : true;
      return {
        ...prev,
        drives: prev.drives.map((drive) =>
          drive.id === id ? { ...drive, applied: nextApplied } : drive
        ),
        notifications: target
          ? [
              {
                id: `nf-${Date.now()}`,
                module: 'Placement Hub',
                message: nextApplied
                  ? `Application recorded for ${target.company} (${target.role}). Deadline reminder active.`
                  : `Withdrew application reminder for ${target.company}.`,
                time: 'Just now',
                unread: true,
              },
              ...prev.notifications,
            ]
          : prev.notifications,
      };
    });
  };

  const handleMarkNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((nf) => ({ ...nf, unread: false })),
    }));
  };

  const liveCounts = {
    stayCount: INITIAL_STAY_LISTINGS.length,
    openIssues: state.issues.filter((i) => i.status !== 'Resolved').length,
    exchangeAvailable: state.exchangeItems.filter((i) => i.status === 'Available').length,
    verifiedDrives: state.drives.length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          onLaunchDemo={handleLaunchDemo}
          onJumpToPilot={() => scrollToSection('pilot')}
          liveCounts={liveCounts}
        />

        <WhyCampusX />

        <ModulesShowcase onOpenDemoTab={handleLaunchDemo} />

        <LiveDemoWorkspace
          activeTab={activeDemoTab}
          onTabChange={setActiveDemoTab}
          stays={INITIAL_STAY_LISTINGS}
          issues={state.issues}
          onAddIssue={handleAddIssue}
          onUpvoteIssue={handleUpvoteIssue}
          onAdvanceIssueStatus={handleAdvanceIssueStatus}
          exchangeItems={state.exchangeItems}
          onAddExchangeItem={handleAddExchangeItem}
          onToggleExchangeSold={handleToggleExchangeSold}
          drives={state.drives}
          onToggleApplyDrive={handleToggleApplyDrive}
          notifications={state.notifications}
          onMarkNotificationsRead={handleMarkNotificationsRead}
          onPushNotification={pushNotification}
        />

        <JourneySection />

        <ArchitectureTrustSection />

        <RoadmapPilotSection onNavigate={scrollToSection} />
      </main>
    </div>
  );
}
