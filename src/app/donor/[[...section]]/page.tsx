import { notFound } from "next/navigation";
import { DonorWorkspace } from "@/features/donors/donor-workspace";
export const metadata = { title:"Donor demonstration" };
export default async function DonorPage({params}:{params:Promise<{section?:string[]}>}) { const {section} = await params; const name = section?.[0] ?? "dashboard"; if ((section?.length ?? 0)>1 || !["dashboard","contributions","impact","updates","recurring","preferences"].includes(name)) notFound(); return <DonorWorkspace section={name} />; }
