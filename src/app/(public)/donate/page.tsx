import { Suspense } from "react";
import { DonationFlow } from "@/features/donations/donation-flow";
export const metadata = { title:"Donate · Interactive demo" };
export default function Donate() { return <div className="container"><Suspense fallback={<div className="section skeleton h-96" />}><DonationFlow /></Suspense></div>; }
