"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CircleCheck, Share2 } from "lucide-react";
import { toast } from "sonner";
import { useDemo } from "@/providers/demo-provider";
import { Button } from "@/components/ui/button";
import { Badge, DemoNotice, EmptyState } from "@/components/shared/common";
import { money } from "@/domain/rules";
import { projectName } from "@/lib/utils";
export function DonationConfirmation() {
  const { state } = useDemo(); const params = useSearchParams(); const donation = state.donations.find(d => d.id === params.get("id") && d.status === "Simulated");
  if (!donation) return <div className="section"><EmptyState title="Start a contribution to explore this step" description="A demo confirmation appears after a simulated contribution. No receipt or payment is generated."><Button asChild><Link href="/donate">Explore donation demo</Link></Button></EmptyState></div>;
  const project = state.projects.find(p => p.id === donation.projectId);
  return <div className="confirmation"><div className="confirmation-icon"><CircleCheck size={36} strokeWidth={1.3} /></div><Badge>Demonstration complete</Badge><h1>Thank you for imagining<br />what’s possible.</h1><p className="muted">You’ve explored how a contribution could connect you with Ankur’s work. No money has changed hands.</p><div className="panel"><DemoNotice compact>Simulation only. This is not a payment confirmation or tax receipt.</DemoNotice><div className="summary-row"><span>Initiative</span><strong>{projectName(donation.projectId,state.projects)}</strong></div><div className="summary-row"><span>Demo contribution</span><strong>{money(donation.amountCents)}</strong></div><div className="summary-row"><span>Frequency</span><strong>{donation.frequency === "monthly" ? "Monthly preview" : "One-time preview"}</strong></div><p className="mt-5">{project?.summary ?? "The General Fund connects flexible support with the organization’s humanitarian mission."}</p></div><div className="flex flex-wrap justify-center gap-3"><Button asChild><Link href="/donor/dashboard">Explore donor dashboard</Link></Button><Button asChild variant="outline"><Link href={project ? `/projects/${project.slug}` : "/updates"}>Follow the work</Link></Button><Button variant="ghost" onClick={async () => { try { await navigator.clipboard.writeText(`${window.location.origin}${project ? `/projects/${project.slug}` : "/projects"}`); toast.success("Demo project link copied."); } catch { toast.error("Could not access the clipboard. Copy the project address from your browser."); } }}><Share2 size={16} />Share project</Button></div></div>;
}
