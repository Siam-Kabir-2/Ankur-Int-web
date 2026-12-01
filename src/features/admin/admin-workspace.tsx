"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  WorkspaceShell,
  moduleTitle,
} from "@/components/layout/workspace-shell";
import { EmptyState } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { roleNames, type Role } from "@/domain/models";
import { canPreview } from "@/domain/rules";
import { AdminOverview } from "./overview";
import { AdminProjects } from "./projects";
import {
  DonationRecords,
  FundsModule,
  ExpensesModule,
  DonorsModule,
} from "./finance";
import { AdminEvents, VolunteersModule, SponsorshipsModule } from "./community";
import { ContentModule, ReportsModule, SettingsModule } from "./content";
const modules: Record<string, React.ComponentType> = {
  overview: AdminOverview,
  projects: AdminProjects,
  donations: DonationRecords,
  funds: FundsModule,
  expenses: ExpensesModule,
  donors: DonorsModule,
  events: AdminEvents,
  volunteers: VolunteersModule,
  sponsorships: SponsorshipsModule,
  content: ContentModule,
  reports: ReportsModule,
  settings: SettingsModule,
};
export function AdminWorkspace({ section }: { section: string }) {
  const [role, setRole] = useState<Role>("Super Admin");
  const Component = modules[section];
  const overview = section === "overview";

  return (
    <WorkspaceShell
      kind="admin"
      section={section}
      toolbar={
        <label className="workspace-role">
          <span>Preview role</span>
          <select
            aria-label="Preview role"
            value={role}
            onChange={(event) => setRole(event.target.value as Role)}
          >
            {roleNames.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      }
    >
      <div className="workspace-heading">
        <div>
          <h1>{moduleTitle(section)}</h1>
          {overview && (
            <p>
              Review project records, sample contributions, and expense
              requests.
            </p>
          )}
        </div>
        {overview && canPreview(role, "projects") && (
          <Button asChild>
            <Link href="/admin/projects">
              Manage projects <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        )}
      </div>
      {canPreview(role, section) ? (
        <Component />
      ) : (
        <EmptyState
          title="Outside this role preview"
          description={`The ${role} preview does not include this module. Choose another role to continue exploring. This is a UI demonstration, not an access-control boundary.`}
        />
      )}
    </WorkspaceShell>
  );
}
