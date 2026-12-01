import { ArrowDownRight, ChartColumn, FileCheck2 } from "lucide-react";
import { Transparency } from "@/features/impact/transparency";
export const metadata = { title: "Impact & transparency" };
export default function ImpactPage() {
  return (
    <div className="container public-page">
      <header className="report-masthead">
        <div>
          <h1>Impact and transparency</h1>
          <p>
            See what Ankur has published, what still needs confirmation, and how
            sample giving records are reported.
          </p>
        </div>
        <nav aria-label="Impact sections">
          <a href="#verified-projects">
            <FileCheck2 size={22} strokeWidth={1.6} aria-hidden="true" />
            <span>
              <strong>Project sources</strong>
              <small>Published initiatives and verification status</small>
            </span>
            <ArrowDownRight size={20} aria-hidden="true" />
          </a>
          <a href="#giving-report">
            <ChartColumn size={22} strokeWidth={1.6} aria-hidden="true" />
            <span>
              <strong>Sample giving report</strong>
              <small>
                Illustrative contributions, pledges, and allocations
              </small>
            </span>
            <ArrowDownRight size={20} aria-hidden="true" />
          </a>
        </nav>
      </header>
      <Transparency />
    </div>
  );
}
