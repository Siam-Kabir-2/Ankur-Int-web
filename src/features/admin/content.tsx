"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Download, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { useDemo } from "@/providers/demo-provider";
import { Badge, DemoNotice, Photo } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { RecordEditor, type EditorConfig } from "@/components/shared/record-editor";
import { updateSchema, type ProjectUpdate } from "@/domain/models";
import { downloadCsv, downloadText, projectName } from "@/lib/utils";
import { reports } from "@/data/seed";
export function ContentModule() {
  const {state,repository} = useDemo(); const [editor,setEditor] = useState<EditorConfig|null>(null); const [media,setMedia] = useState(false);
  function edit(update?:ProjectUpdate) { setEditor({title:update ? "Edit sample content" : "Create a project update",fields:[{name:"title",label:"Title",value:update?.title},{name:"project",label:"Related project",type:"select",value:update?.projectId,options:state.projects.map(p => ({value:p.id,label:p.title}))},{name:"category",label:"Content type",type:"select",value:update?.category,options:[...new Set([update?.category ?? "Project update","Project update","Story","Announcement","Activity report"])].map(c => ({value:c,label:c}))},{name:"status",label:"Publishing status",type:"select",value:update?.status ?? "Draft",options:["Draft","Published","Scheduled"].map(s => ({value:s,label:s}))},{name:"date",label:"Publication date (scheduled is a preview)",type:"date",value:update?.date.slice(0,10) ?? "2026-11-20"},{name:"summary",label:"Short summary",type:"textarea",value:update?.summary},{name:"body",label:"Article content",type:"textarea",value:update?.body}],onSave:v => {
    const id = update?.id ?? crypto.randomUUID(); const parsed = updateSchema.safeParse({id,slug:update?.slug ?? `update-${id.slice(-8)}`,projectId:v.project,title:v.title,summary:v.summary,body:v.body,date:v.date,category:v.category,status:v.status,image:update?.image ?? "/images/education.jpg",demo:true,source:update?.source ?? ""});
    if (!parsed.success || !v.title.trim() || !v.body.trim()) return "Add a title and article content.";
    repository.update(s => ({...s,updates:update ? s.updates.map(u => u.id === id ? parsed.data : u) : [parsed.data,...s.updates]}),"Sample content saved."); toast.success(v.status === "Published" ? "Demo update published locally." : "Demo draft saved. Scheduled publishing is a preview only.");
  } }); }
  return <><div className="flex gap-3 justify-end mb-6"><Button variant="outline" onClick={() => setMedia(true)}>Media preview</Button><Button onClick={() => edit()}><Plus size={16} />Create update</Button></div><div className="table-wrap"><table><thead><tr><th scope="col">Content</th><th scope="col">Project</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead><tbody>{state.updates.map(u => <tr key={u.id}><td className="table-title">{u.title}<span className="muted">{u.category} · {u.demo ? "Illustrative" : "Source-based summary"}</span></td><td>{projectName(u.projectId,state.projects)}</td><td><Badge>{u.status}</Badge></td><td><div className="table-actions"><button onClick={() => edit(u)}>Edit content</button>{u.status === "Published" && <Link href={`/stories/${u.slug}`} className="text-link">View</Link>}</div></td></tr>)}</tbody></table></div>{editor && <RecordEditor config={editor} onClose={() => setEditor(null)} />}<Modal open={media} onOpenChange={setMedia} title="Demo media library" description="Illustrative stock photographs. These are not approved Ankur beneficiary or field photographs."><div className="grid grid-cols-2 gap-4">{["community","classroom","education","healthcare","water"].map(name => <Photo key={name} src={`/images/${name}.jpg`} alt={`Illustrative ${name} photograph`} className="h-36 rounded-md" />)}</div><Link href="/credits" className="text-link mt-5">View photo sources</Link></Modal></>;
}
export function ReportsModule() {
  const {state} = useDemo();
  const exports = [
    {title:"Donation summary",description:"Sample contribution amounts, destinations, and status.",run:() => downloadCsv("demo-donations.csv",state.donations.map(d => ({...d,project:projectName(d.projectId,state.projects)})))},
    {title:"Project performance",description:"Shared project status and verification metadata.",run:() => downloadCsv("demo-projects.csv",state.projects.map(p => ({title:p.title,category:p.category,status:p.status,illustrative:p.demo})))},
    {title:"Fund allocations",description:"Sample commitments by fund and project.",run:() => downloadCsv("demo-allocations.csv",state.allocations.map(a => ({...a,project:projectName(a.projectId,state.projects)})))},
    {title:"Event registrations",description:"Anonymous demo registration counts.",run:() => downloadCsv("demo-events.csv",state.events.map(e => ({title:e.title,status:e.status,capacity:e.capacity,registered:state.registrations.filter(r => r.eventId === e.id).reduce((sum,r) => sum+r.attendees,0)})))},
    {title:"Volunteer activity",description:"Fictional volunteer interests and assignment statuses.",run:() => downloadCsv("demo-volunteers.csv",state.volunteers)},
    {title:"Program impact preview",description:"Reporting availability; no invented beneficiary outcomes.",run:() => downloadText("demo-impact-report.txt","DEMONSTRATION ONLY\n\n"+reports.map(r => `${r.title}: ${r.status}\n${r.description}`).join("\n\n"))},
  ];
  return <div className="event-grid">{exports.map(report => <section className="panel" key={report.title}><Badge>Sample export</Badge><h3 className="mt-4">{report.title}</h3><p>{report.description}</p><Button variant="outline" className="mt-5" onClick={report.run}><Download size={15} />Download sample</Button></section>)}</div>;
}
export function SettingsModule() {
  const {repository} = useDemo(); const [reset,setReset] = useState(false);
  return <div className="form-stack"><div className="panel"><h3>Roles & access preview</h3><p>Use the role selector in the top bar to preview how module visibility changes. This is not authentication or authorization.</p><div className="panel-rule" /><DemoNotice>Production access, financial decisions, and private records must be enforced by a secure backend. This public prototype contains only demonstration data.</DemoNotice></div><div className="panel"><h3>Start the presentation fresh</h3><p>Restore the original sample projects, contributions, events, and preferences in this browser.</p><Button variant="outline" className="mt-5" onClick={() => setReset(true)}><RotateCcw size={15} />Reset demo data</Button></div><Modal open={reset} onOpenChange={setReset} title="Restore the original demo?" description="Local sample changes will be replaced by the original dataset. This does not affect any real organizational records."><div className="form-actions"><Button variant="outline" onClick={() => setReset(false)}>Keep my changes</Button><Button onClick={() => {repository.reset();setReset(false);toast.success("Original demo data restored.");}}>Restore demo data</Button></div></Modal></div>;
}
