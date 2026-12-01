import { Suspense } from "react";
import { DonationConfirmation } from "@/features/donations/confirmation";
export const metadata = { title:"Demo contribution summary" };
export default function Confirmation() { return <div className="container"><Suspense fallback={<p className="section">Loading your demo summary…</p>}><DonationConfirmation /></Suspense></div>; }
