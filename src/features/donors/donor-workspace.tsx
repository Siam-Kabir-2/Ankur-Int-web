"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bell, FileText, FolderHeart, Heart, Repeat2 } from "lucide-react";
import { toast } from "sonner";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { useDemo } from "@/providers/demo-provider";
import { sumContributions, money, formatDate } from "@/domain/rules";
import { projectName } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WorkspaceMetrics } from "@/components/ui/workspace-metrics";
import { Badge, EmptyState } from "@/components/shared/common";
import { ProjectCard } from "@/features/projects/project-card";
import { DonationRecords } from "@/features/admin/finance";
import { categories, type DemoState } from "@/domain/models";
import { donor } from "@/data/seed";

function donorUpdates(state: DemoState, projectIds: Set<string>) {
  return state.updates.filter((update) => projectIds.has(update.projectId) && update.status === "Published");
}

function DonorOverview() {
  const { state } = useDemo();
  const donations = state.donations.filter((donation) => donation.donorId === donor.id);
  const destinations = new Set(donations.map((donation) => donation.projectId));
  const connectedProjects = state.projects.filter((project) => destinations.has(project.id));
  const updates = donorUpdates(state, destinations);
  const recent = [...donations].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const recurring = donations.some((donation) => donation.frequency === "monthly");

  return (
    <>
      <WorkspaceMetrics metrics={[
        { label: "Your sample giving", value: money(sumContributions(donations)), note: "Excludes sample pledges", href: "/donor/contributions", icon: Heart },
        { label: "Projects supported", value: connectedProjects.length, note: "Based on sample giving", href: "/donor/impact", icon: FolderHeart },
        { label: "Contribution records", value: donations.length, note: "Sample and simulated entries", href: "/donor/contributions", icon: FileText },
        { label: "Recurring preference", value: !recurring ? "None" : state.preferences.monthlyPaused ? "Paused" : "Active", note: "Demo preference only", href: "/donor/recurring", icon: Repeat2 },
      ]} />

      <div className="workspace-board">
        <section className="panel">
          <div className="workspace-panel-heading">
            <div><h2>Recent contributions</h2><p>Your sample and simulated giving history</p></div>
            <span className="workspace-panel-icon"><Heart size={19} aria-hidden="true" /></span>
          </div>
          {recent.length > 0 ? (
            <ul className="workspace-records">
              {recent.map((record) => (
                <li key={record.id}>
                  <span><strong>{projectName(record.projectId, state.projects)}</strong><small>{formatDate(record.date)} · {record.status}</small></span>
                  <span className="workspace-record-value">{money(record.amountCents)}</span>
                </li>
              ))}
            </ul>
          ) : <p className="py-5">Your sample contributions will appear here.</p>}
          <Link href="/donor/contributions" className="workspace-panel-link">View contribution history <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>

        <section className="panel">
          <div className="workspace-panel-heading">
            <div><h2>Project updates</h2><p>News from projects in your sample history</p></div>
            <span className="workspace-panel-icon"><Bell size={19} aria-hidden="true" /></span>
          </div>
          {updates.length > 0 ? (
            <ul className="workspace-records">
              {updates.slice(0, 3).map((update) => (
                <li key={update.id}>
                  <span><strong><Link href={`/stories/${update.slug}`}>{update.title}</Link></strong><small>{update.demo ? "Demo update" : "Published source overview"}</small></span>
                </li>
              ))}
            </ul>
          ) : <p className="py-5">No project updates are available yet.</p>}
          <Link href="/donor/updates" className="workspace-panel-link">Read all project updates <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>

      {connectedProjects.length > 0 && (
        <section className="workspace-projects">
          <h2>Projects in your giving history</h2>
          <div className="project-grid">{connectedProjects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </section>
      )}
    </>
  );
}
function DonorUpdates() { const {state} = useDemo(); const ids = new Set(state.donations.filter(d => d.donorId === donor.id).map(d => d.projectId)); const updates = donorUpdates(state, ids); return <div className="record-list">{updates.map(u => <article key={u.id} className="panel"><Badge tone={u.demo ? "warm" : "sage"}>{u.demo ? "Demonstration content" : "Published source overview"}</Badge><h3 className="mt-4">{u.title}</h3><p>{u.summary}</p><p className="mt-3 text-xs muted">{formatDate(u.date)} · {projectName(u.projectId,state.projects)}</p><Link href={`/stories/${u.slug}`} className="text-link mt-4">Read the update</Link></article>)}{!updates.length && <EmptyState description="Updates for your supported projects will appear here once published." />}</div>; }
function DonorImpact() { const {state} = useDemo(); const ids = new Set(state.donations.filter(d => d.donorId === "demo-donor").map(d => d.projectId)); return <div className="event-grid">{state.projects.filter(p => ids.has(p.id)).map(p => <section className="panel" key={p.id}><Badge>{p.category}</Badge><h3 className="mt-4">{p.title}</h3><p>{p.summary}</p><div className="timeline my-7">{p.milestones.map((m,i) => <div key={`${i}-${m}`}><span className="text-sm">{m}</span><p className="text-xs muted">{i === 0 ? "Documented in the published proposal" : "Pending confirmation"}</p></div>)}</div><Link href={`/projects/${p.slug}`} className="text-link">Explore the project</Link></section>)}</div>; }
function RecurringGiving() { const {state,repository} = useDemo(); const records = state.donations.filter(d => d.donorId === "demo-donor" && d.frequency === "monthly"); return <div className="event-grid">{records.map(d => <div className="panel" key={d.id}><Badge>{state.preferences.monthlyPaused ? "Paused in demo" : "Active preview"}</Badge><h3 className="mt-4">{money(d.amountCents)} / month</h3><p>{projectName(d.projectId,state.projects)}</p><p className="mt-4">This is a subscription preview. No payment schedule exists.</p><Button variant="outline" className="mt-6" onClick={() => {repository.update(s => ({...s,preferences:{...s.preferences,monthlyPaused:!s.preferences.monthlyPaused}})); toast.success("Recurring preference updated locally. No payment subscription changed.");}}>{state.preferences.monthlyPaused ? "Resume demo preference" : "Pause demo preference"}</Button></div>)}{!records.length && <EmptyState description="Try a monthly simulated contribution to explore recurring giving." />}</div>; }
function Preferences() {
  const {state,repository} = useDemo(); const [profile,setProfile] = useState("Alex · sample supporter");
  return <div className="panel max-w-2xl"><h3>A connection on your terms.</h3><form key={`${state.preferences.interest}-${state.preferences.emailUpdates}-${state.preferences.anonymous}`} className="form-stack mt-6" onSubmit={e => {e.preventDefault();const values = new FormData(e.currentTarget);repository.update(s => ({...s,preferences:{...s.preferences,emailUpdates:values.has("updates"),anonymous:values.has("anonymous"),interest:String(values.get("interest"))}}));toast.success("Preferences saved in this browser. Personal name is not persisted.");}}><label className="field">Display name (form preview only)<input value={profile} onChange={e => setProfile(e.target.value)} maxLength={100} /><span className="field-help">Personal details are not saved. Profile and email changes require a future secure account service.</span></label><label className="field">Area of interest<select name="interest" defaultValue={state.preferences.interest}>{categories.map(c => <option key={c}>{c}</option>)}</select></label><label className="checkbox-label"><input name="updates" type="checkbox" defaultChecked={state.preferences.emailUpdates} />Send me project updates (demo preference)</label><label className="checkbox-label"><input name="anonymous" type="checkbox" defaultChecked={state.preferences.anonymous} />Prefer anonymous recognition</label><Button type="submit" className="justify-self-start">Save demo preferences</Button></form></div>;
}
const headings:Record<string,[string,string]> = { dashboard:[`Welcome, ${donor.name}`,"Review your sample contributions and updates from the projects they support."],contributions:["Your contributions","A history of sample and simulated gifts."],impact:["Projects you support","Published project descriptions and milestone summaries."],updates:["Project updates","Published information and clearly labeled demo updates."],recurring:["Recurring giving","Review or change your recurring giving preference."],preferences:["Donor preferences","Set your local demo communication and recognition preferences."] };
export function DonorWorkspace({section}:{section:string}) { const [title,description] = headings[section]; return <WorkspaceShell kind="donor" section={section}><div className="workspace-heading"><div><h1>{title}</h1><p>{description}</p></div></div>{section === "dashboard" && <DonorOverview />}{section === "contributions" && <DonationRecords donorOnly />}{section === "impact" && <DonorImpact />}{section === "updates" && <DonorUpdates />}{section === "recurring" && <RecurringGiving />}{section === "preferences" && <Preferences />}</WorkspaceShell>; }
