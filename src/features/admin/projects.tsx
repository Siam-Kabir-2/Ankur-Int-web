"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Archive, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { useDemo } from "@/providers/demo-provider";
import { categories, statuses, projectSchema, type Project } from "@/domain/models";
import { filterProjects } from "@/domain/rules";
import { Button } from "@/components/ui/button";
import { Badge, EmptyState } from "@/components/shared/common";
import { Modal } from "@/components/ui/modal";
import { RecordEditor, type EditorConfig } from "@/components/shared/record-editor";
export function AdminProjects() {
  const { state,repository } = useDemo(); const [query,setQuery] = useState(""); const [category,setCategory] = useState("All"); const [editor,setEditor] = useState<EditorConfig|null>(null); const [archive,setArchive] = useState<Project|null>(null);
  function edit(project?:Project) {
    setEditor({ title:project ? "Edit project" : "Create a sample project", fields:[
      { name:"title",label:"Project title",value:project?.title },{ name:"category",label:"Area of work",type:"select",value:project?.category,options:categories.map(c => ({label:c,value:c})) },{ name:"location",label:"Location",value:project?.location ?? "Bangladesh" },{ name:"status",label:"Demo status",type:"select",value:project?.status ?? "Active demo",options:statuses.map(s => ({label:s,value:s})) },{ name:"summary",label:"Short description",type:"textarea",value:project?.summary },{ name:"description",label:"Project overview",type:"textarea",value:project?.description },{ name:"target",label:"Illustrative fundraising target (USD)",type:"number",min:0,max:10000000,step:"0.01",value:String((project?.targetCents ?? 0)/100) },{ name:"coordinator",label:"Sample coordinator / role",value:project?.coordinator ?? "Demo project coordinator" },{ name:"milestones",label:"Milestones (one per line)",type:"textarea",value:project?.milestones.join("\n") ?? "Project plan drafted\nCommunity needs reviewed" },
    ], onSave:values => {
      const id = project?.id ?? `project-${crypto.randomUUID()}`; const title = values.title.trim();
      const parsed = projectSchema.safeParse({ id,slug:project?.slug ?? `${title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "initiative"}-${id.slice(-6)}`,title,category:values.category,location:values.location,summary:values.summary,description:values.description,image:project?.image ?? "/images/education.jpg",status:values.status,source:project?.source ?? "",verifiedOn:new Date().toISOString(),demo:true,targetCents:Math.round(Number(values.target)*100),coordinator:values.coordinator,milestones:values.milestones.split("\n").filter(Boolean) });
      if (!parsed.success) return parsed.error.issues[0].message;
      repository.update(s => ({ ...s,projects:project ? s.projects.map(p => p.id === id ? parsed.data : p) : [parsed.data,...s.projects] }),`Demo project ${project ? "updated" : "created"}: ${title}`); toast.success("Project saved. Public views now use this record.");
    } });
  }
  const filtered = filterProjects(state.projects,query,category);
  return <><div className="workspace-toolbar"><label className="field">Search projects<input placeholder="Find an initiative" value={query} onChange={e => setQuery(e.target.value)} /></label><label className="field">Area of work<select value={category} onChange={e => setCategory(e.target.value)}><option value="All">All causes</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label><Button onClick={() => edit()}><Plus size={17} />Create project</Button></div>{filtered.length ? <div className="table-wrap"><table><caption className="sr-only">Shared project records</caption><thead><tr><th scope="col">Project</th><th scope="col">Category</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead><tbody>{filtered.map(project => <tr key={project.id}><td className="table-title">{project.title}<span className="muted">{project.location} {project.demo ? "· Demo record" : ""}</span></td><td>{project.category}</td><td><Badge tone="warm">{project.status}</Badge></td><td><div className="table-actions"><button aria-label={`Edit ${project.title}`} onClick={() => edit(project)}><Pencil size={15} /></button><button aria-label={`Archive ${project.title}`} onClick={() => setArchive(project)} disabled={project.status === "Archived"}><Archive size={15} /></button><Link href={`/projects/${project.slug}`} className="icon-button" aria-label={`View ${project.title}`}><ExternalLink size={15} /></Link></div></td></tr>)}</tbody></table></div> : <EmptyState description="No project matches these filters." />}{editor && <RecordEditor config={editor} onClose={() => setEditor(null)} />}<Modal open={!!archive} onOpenChange={open => { if (!open) setArchive(null); }} title="Archive this demo project?" description="The record remains in the directory as archived and can be restored using Edit."><p>{archive?.title}</p><div className="form-actions"><Button variant="outline" onClick={() => setArchive(null)}>Cancel</Button><Button onClick={() => { repository.update(s => ({ ...s,projects:s.projects.map(p => p.id === archive?.id ? {...p,status:"Archived"} : p) }),"A demo project was archived."); setArchive(null); toast.success("Project archived locally."); }}>Archive project</Button></div></Modal></>;
}
