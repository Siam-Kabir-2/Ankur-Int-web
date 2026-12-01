import { describe,it,expect,vi } from "vitest";
import { seed } from "@/data/seed";
import { canPreview,csvCell,filterProjects,fundAvailable,fundingPercent,monthlyContributionSeries,sumContributions } from "@/domain/rules";
import { donationFormSchema } from "@/features/donations/donation-schema";
import { createDemoRepository,STORAGE_KEY } from "@/data/repository";
describe("financial semantics",() => {
  it("does not count pledges as contributions",() => expect(sumContributions(seed.donations)).toBe(90000));
  it("uses distinct calendar months for the dashboard chart and excludes pledges", () => {
    const contribution = seed.donations[0];
    const series = monthlyContributionSeries([
      { ...contribution, date: "2026-01-15" },
      { ...contribution, date: "2026-12-20", status: "Sample pledge" },
      { ...contribution, date: "2027-01-02" },
    ]);
    expect(series).toHaveLength(6);
    expect(series[0]).toEqual({ name: "Aug 2026", amount: 0 });
    expect(series.slice(-2)).toEqual([
      { name: "Dec 2026", amount: 0 },
      { name: "Jan 2027", amount: 100 },
    ]);
    expect(monthlyContributionSeries([])).toEqual([]);
  });
  it("clamps progress and handles missing targets",() => {expect(fundingPercent(150,100)).toBe(100);expect(fundingPercent(100,0)).toBe(0);expect(fundingPercent(-30,100)).toBe(0);});
  it("deducts allocations from sample opening balances without treating simulations as cash",() => {expect(fundAvailable(seed,"general-fund")).toBe(400000);expect(fundAvailable({...seed,donations:[]},"general-fund")).toBe(400000);});
  it("escapes spreadsheet formula injection and quotes",() => {expect(csvCell("=SUM(A1)" )).toBe('"\'=SUM(A1)"');expect(csvCell('a"b')).toBe('"a""b"');});
});
describe("discovery and validation",() => {
  it("combines category, location, status, and text filters",() => {expect(filterProjects(seed.projects,"mentorship","Scholarships","Status unverified","Bangladesh")).toHaveLength(1);expect(filterProjects(seed.projects,"mentorship","Healthcare")).toHaveLength(0);});
  it("keeps UI role capabilities narrow",() => {expect(canPreview("Finance Manager","funds")).toBe(true);expect(canPreview("Donor","funds")).toBe(false);});
  it.each(["0","-1","1.234","NaN","100001",""])("rejects invalid contribution amount %s",amount => {expect(donationFormSchema.shape.amount.safeParse(amount).success).toBe(false);});
  it.each(["1","25","25.50","100000"])("accepts valid USD amount %s",amount => {expect(donationFormSchema.shape.amount.safeParse(amount).success).toBe(true);});
});
describe("replaceable browser repository",() => {
  it("notifies subscribers, persists shared edits, and resets deterministically",() => {const repo=createDemoRepository(vi.fn());const changed=vi.fn();const unsubscribe=repo.subscribe(changed);repo.update(s=>({...s,projects:s.projects.map(p=>p.id==="aus"?{...p,title:"Changed sample"}:p)}));expect(changed).toHaveBeenCalledOnce();expect(repo.getProjects().find(p=>p.id==="aus")?.title).toBe("Changed sample");const second=createDemoRepository(vi.fn());second.hydrate();expect(second.getProjects().find(p=>p.id==="aus")?.title).toBe("Changed sample");repo.reset();expect(repo.getSnapshot()).toEqual(seed);unsubscribe();});
  it("recovers from malformed persisted data",() => {localStorage.setItem(STORAGE_KEY,'{"version":99}');const error=vi.fn();const repo=createDemoRepository(error);repo.hydrate();expect(repo.getSnapshot()).toEqual(seed);expect(error).toHaveBeenCalledOnce();});
});
