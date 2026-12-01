"use client";

import { ArrowUpRight, Download, FileText } from "lucide-react";
import { SiteLink as Link } from "@/components/layout/site-link";
import { useDemo } from "@/providers/demo-provider";
import { categories } from "@/domain/models";
import { money, sumContributions } from "@/domain/rules";
import { downloadCsv, projectName } from "@/lib/utils";
import { FundingChart } from "./chart";
import { Badge, DemoNotice } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { organization, reports } from "@/data/seed";

export function Transparency() {
  const { state } = useDemo();
  const categoryByProject = new Map(
    state.projects.map((project) => [project.id, project.category]),
  );
  const chartData = categories.map((category) => ({
    name:
      category === "Community Development"
        ? "Community"
        : category === "Disaster Relief"
          ? "Relief"
          : category === "Social Welfare"
            ? "Welfare"
            : category,
    amount:
      sumContributions(
        state.donations.filter(
          (donation) => categoryByProject.get(donation.projectId) === category,
        ),
      ) / 100,
  }));
  const contributionTotals = chartData.map(({ name, amount }) => ({
    cause: name,
    sampleContributionsUSD: amount,
  }));

  return (
    <>
      <section
        className="impact-evidence"
        id="verified-projects"
        aria-labelledby="published-initiatives-title"
      >
        <div className="impact-evidence-intro">
          <h2 id="published-initiatives-title">Published initiatives</h2>
          <p>
            Current program outcomes and financial balances still need
            confirmation. Ankur’s project pages describe the proposals and
            programs behind these records.
          </p>
          <a
            className="text-link"
            href={organization.source}
            target="_blank"
            rel="noreferrer"
          >
            Read Ankur’s published history{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ul className="evidence-list">
          {state.projects
            .filter((project) => !project.demo)
            .map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.slug}`}>
                  <span>
                    <small>{project.category}</small>
                    <strong>{project.title}</strong>
                  </span>
                  <Badge tone="warm">{project.status}</Badge>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </li>
            ))}
        </ul>
      </section>
      <section
        id="giving-report"
        className="impact-report"
        aria-labelledby="giving-report-title"
      >
        <div className="section-heading">
          <h2 id="giving-report-title">Sample giving report</h2>
          <p>
            Explore how contributions, pledges, and allocations would appear in
            a financial report.
          </p>
        </div>
        <DemoNotice>
          Every financial value below is illustrative. The report uses simulated
          and sample records.
        </DemoNotice>
        <div className="dashboard-grid">
          <section className="panel">
            <h3>Sample contributions by cause</h3>
            <FundingChart data={chartData} />
            <p className="text-xs muted mt-4">
              This chart excludes the General Fund and sample pledges.
            </p>
          </section>
          <section className="panel">
            <h3>Sample totals</h3>
            <div className="summary-row">
              <span>Contributions</span>
              <strong>{money(sumContributions(state.donations))}</strong>
            </div>
            <div className="summary-row">
              <span>Pledges</span>
              <strong>
                {money(
                  state.donations
                    .filter((record) => record.status === "Sample pledge")
                    .reduce((sum, record) => sum + record.amountCents, 0),
                )}
              </strong>
            </div>
            <div className="summary-row">
              <span>Allocations</span>
              <strong>
                {money(
                  state.allocations.reduce(
                    (sum, record) => sum + record.amountCents,
                    0,
                  ),
                )}
              </strong>
            </div>
            <Button
              variant="outline"
              className="mt-5"
              onClick={() =>
                downloadCsv("illustrative-cause-report.csv", contributionTotals)
              }
            >
              <Download size={16} /> Download sample report
            </Button>
          </section>
        </div>
      </section>
      <section className="impact-report" aria-labelledby="report-library-title">
        <div className="section-heading">
          <h2 id="report-library-title">Report library</h2>
        </div>
        <ul className="impact-document-list">
          {reports.map((report) => (
            <li key={report.id}>
              <FileText
                className="text-primary shrink-0"
                size={23}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <h3>{report.title}</h3>
                <p>{report.description}</p>
              </div>
              {report.status === "Sample" ? (
                <Button
                  variant="outline"
                  onClick={() =>
                    downloadCsv(
                      `ankur-${report.id}-demo.csv`,
                      report.id === "allocation"
                        ? state.allocations.map((record) => ({
                            fund: record.fundId,
                            project: projectName(
                              record.projectId,
                              state.projects,
                            ),
                            sampleAmountUSD: record.amountCents / 100,
                            date: record.date,
                          }))
                        : contributionTotals,
                    )
                  }
                >
                  <Download size={16} /> Sample CSV
                </Button>
              ) : (
                <Badge tone="neutral">{report.status}</Badge>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
