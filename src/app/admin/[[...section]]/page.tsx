import { notFound } from "next/navigation";
import { AdminWorkspace } from "@/features/admin/admin-workspace";
const adminModules = ["overview","projects","donations","funds","expenses","donors","events","volunteers","sponsorships","content","reports","settings"];
export const metadata = { title:"Admin demonstration" };
export default async function AdminPage({ params }: { params:Promise<{section?:string[]}> }) { const {section} = await params; const name = section?.[0] ?? "overview"; if ((section?.length ?? 0)>1 || !adminModules.includes(name)) notFound(); return <AdminWorkspace section={name} />; }
