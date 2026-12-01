"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  FolderHeart,
  HandCoins,
  History,
  Receipt,
  Wallet,
} from "lucide-react";
import { useDemo } from "@/providers/demo-provider";
import {
  money,
  sumContributions,
  fundAvailable,
  formatDate,
  monthlyContributionSeries,
} from "@/domain/rules";
import { FundingChart } from "@/features/impact/chart";
import { Badge } from "@/components/shared/common";
import { WorkspaceMetrics } from "@/components/ui/workspace-metrics";

export function AdminOverview() {
  const { state } = useDemo();
  const documentedProjects = state.projects.filter((project) => !project.demo);
  const pendingExpenses = state.expenses.filter(
    (expense) => expense.status === "Pending",
  );
  const unallocatedFunds = state.funds.reduce(
    (total, fund) => total + fundAvailable(state, fund.id),
    0,
  );
  const chartData = monthlyContributionSeries(state.donations);
  const upcomingEvents = state.events
    .filter((event) => event.status === "Upcoming")
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 2);

  return (
    <>
      <WorkspaceMetrics
        metrics={[
          {
            label: "Sample contributions",
            value: money(sumContributions(state.donations)),
            note: "Excludes sample pledges",
            href: "/admin/donations",
            icon: HandCoins,
          },
          {
            label: "Documented initiatives",
            value: documentedProjects.length,
            note: "Based on published sources",
            href: "/admin/projects",
            icon: FolderHeart,
          },
          {
            label: "Unallocated sample funds",
            value: money(unallocatedFunds),
            note: "Based on sample balances",
            href: "/admin/funds",
            icon: Wallet,
          },
          {
            label: "Pending expense reviews",
            value: pendingExpenses.length,
            note: "Sample approval queue",
            href: "/admin/expenses",
            icon: Receipt,
          },
        ]}
      />

      <div className="workspace-board workspace-admin-board">
        <section className="panel workspace-chart">
          <div className="workspace-panel-heading">
            <div>
              <h2>Contributions by month</h2>
              <p>Most recent six months of sample records</p>
            </div>
            <Badge tone="neutral">USD</Badge>
          </div>
          {chartData.length > 0 ? (
            <FundingChart data={chartData} />
          ) : (
            <p className="py-10">No sample contributions to show.</p>
          )}
        </section>

        <section className="panel workspace-review">
          <div className="workspace-panel-heading">
            <div>
              <h2>Expense review</h2>
              <p>Sample requests awaiting a decision</p>
            </div>
            <span className="workspace-panel-icon">
              <Receipt size={19} aria-hidden="true" />
            </span>
          </div>
          {pendingExpenses.length > 0 ? (
            <ul className="workspace-records">
              {pendingExpenses.slice(0, 3).map((expense) => (
                <li key={expense.id}>
                  <span>
                    <strong>{expense.title}</strong>
                    <small>{expense.category}</small>
                  </span>
                  <span className="workspace-record-value">
                    {money(expense.amountCents)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-5">There are no pending expense reviews.</p>
          )}
          <Link href="/admin/expenses" className="workspace-panel-link">
            Open approval queue <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </section>

        <section className="panel workspace-activity">
          <div className="workspace-panel-heading">
            <div>
              <h2>Recent demo activity</h2>
              <p>Changes recorded in this workspace</p>
            </div>
            <span className="workspace-panel-icon">
              <History size={19} aria-hidden="true" />
            </span>
          </div>
          {state.activity.length > 0 ? (
            <ul className="workspace-records">
              {state.activity.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <span>
                    <strong>{item.message}</strong>
                    <small>{formatDate(item.date)}</small>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-5">No recent activity.</p>
          )}
        </section>

        <section className="panel workspace-events">
          <div className="workspace-panel-heading">
            <div>
              <h2>Demo events</h2>
              <p>Listed as upcoming in the sample calendar</p>
            </div>
            <span className="workspace-panel-icon">
              <CalendarDays size={19} aria-hidden="true" />
            </span>
          </div>
          {upcomingEvents.length > 0 ? (
            <ul className="workspace-records">
              {upcomingEvents.map((event) => (
                <li key={event.id}>
                  <span>
                    <strong>
                      <Link href={`/events/${event.slug}`}>{event.title}</Link>
                    </strong>
                    <small>{formatDate(event.date)}</small>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-5">No upcoming demo events.</p>
          )}
          <Link href="/admin/events" className="workspace-panel-link">
            Manage demo events <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
