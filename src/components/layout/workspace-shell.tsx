"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarDays,
  ChevronRight,
  FileText,
  FolderHeart,
  GraduationCap,
  HandHeart,
  Heart,
  LayoutDashboard,
  Leaf,
  Menu,
  Receipt,
  Repeat2,
  Settings,
  UserRound,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge, DemoNotice } from "@/components/shared/common";
import { Modal } from "@/components/ui/modal";

type WorkspaceKind = "admin" | "donor";

const navigation = {
  admin: [
    { label: "Manage", modules: ["overview", "projects", "events", "content"] },
    {
      label: "Finance",
      modules: ["donations", "funds", "expenses", "reports"],
    },
    {
      label: "Community",
      modules: ["donors", "volunteers", "sponsorships", "settings"],
    },
  ],
  donor: [
    {
      label: "Your giving",
      modules: ["dashboard", "contributions", "recurring"],
    },
    {
      label: "Project activity",
      modules: ["impact", "updates", "preferences"],
    },
  ],
};
const icons: Record<string, LucideIcon> = {
  overview: LayoutDashboard,
  dashboard: LayoutDashboard,
  projects: FolderHeart,
  donations: Heart,
  contributions: Heart,
  funds: Wallet,
  expenses: Receipt,
  donors: UsersRound,
  events: CalendarDays,
  volunteers: HandHeart,
  sponsorships: GraduationCap,
  content: FileText,
  reports: BarChart3,
  settings: Settings,
  impact: Leaf,
  updates: Bell,
  recurring: Repeat2,
  preferences: UserRound,
};

export function moduleTitle(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function WorkspaceNav({
  kind,
  section,
  onNavigate,
}: {
  kind: WorkspaceKind;
  section: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="workspace-nav" aria-label={`${kind} dashboard navigation`}>
      {navigation[kind].map(({ label, modules }) => (
        <div className="workspace-nav-group" key={label}>
          <p>{label}</p>
          <ul>
            {modules.map((module) => {
              const Icon = icons[module];
              return (
                <li key={module}>
                  <Link
                    href={
                      kind === "admin" && module === "overview"
                        ? "/admin"
                        : `/${kind}/${module}`
                    }
                    aria-current={section === module ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    <Icon size={18} strokeWidth={1.65} aria-hidden="true" />
                    {moduleTitle(module)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function WorkspaceShell({
  kind,
  section,
  children,
  toolbar,
}: {
  kind: WorkspaceKind;
  section: string;
  children: ReactNode;
  toolbar?: ReactNode;
}) {
  const [menu, setMenu] = useState(false);
  const title = kind === "admin" ? "Admin workspace" : "Donor workspace";

  return (
    <div className="workspace">
      <aside className="sidebar">
        <Link
          href="/"
          className="workspace-brand"
          aria-label="Ankur International home"
        >
          <Image
            src="/images/official-logo.png"
            width={199}
            height={61}
            alt="Ankur International"
          />
        </Link>
        <WorkspaceNav kind={kind} section={section} />
        <Link href="/" className="workspace-back">
          <ArrowLeft size={17} aria-hidden="true" /> Public website
        </Link>
      </aside>
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="workspace-location">
            <button
              type="button"
              className="icon-button workspace-menu-trigger"
              aria-label="Open workspace navigation"
              onClick={() => setMenu(true)}
            >
              <Menu size={21} aria-hidden="true" />
            </button>
            <span className="workspace-location-name">{title}</span>
            <ChevronRight
              className="workspace-location-divider"
              size={15}
              aria-hidden="true"
            />
            <span className="workspace-location-page">
              {moduleTitle(section)}
            </span>
            <Badge>Demo</Badge>
          </div>
          {toolbar ?? (
            <Link href="/donate" className="workspace-top-action">
              Giving demo <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </header>
        <main id="main-content" className="workspace-content">
          <DemoNotice compact>
            Financial records and workspace actions are simulated. Demo changes
            stay in this browser.
          </DemoNotice>
          {children}
        </main>
      </div>
      <Modal
        open={menu}
        onOpenChange={setMenu}
        title={title}
        description="Choose a section of the demo workspace."
      >
        <WorkspaceNav
          kind={kind}
          section={section}
          onNavigate={() => setMenu(false)}
        />
        <Link
          href="/"
          className="workspace-back"
          onClick={() => setMenu(false)}
        >
          <ArrowLeft size={17} aria-hidden="true" /> Public website
        </Link>
      </Modal>
    </div>
  );
}
