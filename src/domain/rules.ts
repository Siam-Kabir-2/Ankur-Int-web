import type { DemoState, Donation, Project, Role } from "./models";

export const money = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);
export const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(date));
export function fundingPercent(raised: number, target: number) { return target <= 0 ? 0 : Math.min(100, Math.max(0, Math.round(raised / target * 100))); }
export function sumContributions(donations: Donation[]) { return donations.filter(d => d.status !== "Sample pledge").reduce((sum, d) => sum + d.amountCents, 0); }
export function monthlyContributionSeries(donations: Donation[]) {
  const months = new Map<string, Donation[]>();
  let latest = "";
  for (const donation of donations) {
    const date = new Date(donation.date);
    if (!Number.isFinite(date.getTime())) continue;
    const month = date.toISOString().slice(0, 7);
    if (month > latest) latest = month;
    const records = months.get(month) ?? [];
    records.push(donation);
    months.set(month, records);
  }
  if (!latest) return [];

  const end = new Date(`${latest}-01T00:00:00Z`);
  const label = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + index - 5, 1));
    const month = date.toISOString().slice(0, 7);
    return { name: label.format(date), amount: sumContributions(months.get(month) ?? []) / 100 };
  });
}
export function projectTotal(state: DemoState, projectId: string) { return sumContributions(state.donations.filter(d => d.projectId === projectId)); }
export function filterProjects(projects: Project[], query: string, category = "All", status = "All", location = "All") {
  const term = query.trim().toLowerCase();
  return projects.filter(p => `${p.title} ${p.summary} ${p.location}`.toLowerCase().includes(term) && (category === "All" || p.category === category) && (status === "All" || p.status === status) && (location === "All" || p.location === location));
}
export function fundAvailable(state: DemoState, fundId: string) {
  const opening = state.funds.find(f => f.id === fundId)?.openingCents ?? 0;
  return opening - state.allocations.filter(a => a.fundId === fundId).reduce((total, a) => total + a.amountCents, 0);
}
const allowed: Record<Role, string[]> = {
  "Super Admin": ["overview", "projects", "donations", "funds", "expenses", "donors", "events", "volunteers", "sponsorships", "content", "reports", "settings"],
  "Finance Manager": ["overview", "donations", "funds", "expenses", "reports"],
  "Project Coordinator": ["overview", "projects", "events", "expenses"],
  "Content Manager": ["overview", "content"], "Volunteer Manager": ["overview", "volunteers", "events"], "Donor": ["overview"],
};
export function canPreview(role: Role, module: string) { return allowed[role].includes(module); }
export function csvCell(value: unknown) { const text = String(value ?? ""); return `"${(/^[=+@\-\t\r]/.test(text) ? "'" + text : text).replaceAll('"', '""')}"`; }
export function toCsv(rows: Record<string, unknown>[]) { if (!rows.length) return "No sample records"; const keys = Object.keys(rows[0]); return [keys.map(csvCell).join(","), ...rows.map(r => keys.map(k => csvCell(r[k])).join(","))].join("\r\n"); }
