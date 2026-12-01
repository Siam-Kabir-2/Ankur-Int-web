import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

type WorkspaceMetric = {
  label: string;
  value: string | number;
  note: string;
  href: string;
  icon: LucideIcon;
};

export function WorkspaceMetrics({
  metrics,
}: {
  metrics: readonly WorkspaceMetric[];
}) {
  return (
    <ul
      aria-label="Workspace summary"
      className="metric-grid workspace-metrics"
    >
      {metrics.map(({ label, value, note, href, icon: Icon }) => (
        <li key={label}>
          <Link className="workspace-metric" href={href}>
            <span className="workspace-metric-heading">
              <span className="workspace-metric-icon">
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="metric-arrow"
                size={19}
                aria-hidden="true"
              />
            </span>
            <p>{label}</p>
            <strong>{value}</strong>
            <small>{note}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
