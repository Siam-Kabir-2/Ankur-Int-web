import { SiteLink as Link } from "./site-link";
import { ArrowUpRight } from "lucide-react";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["About Ankur", "/about"],
      ["Project archive", "/projects"],
      ["Impact and transparency", "/impact"],
      ["Stories and updates", "/stories"],
    ],
  },
  {
    title: "Take part",
    links: [
      ["Volunteer", "/volunteer"],
      ["Partner with Ankur", "/partners"],
      ["Events", "/events"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Demo workspaces",
    links: [
      ["Donor dashboard", "/donor/dashboard"],
      ["Admin dashboard", "/admin"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-identity">
            <Link href="/" className="footer-wordmark">
              Ankur<span>International</span>
            </Link>
            <p>Founded in Portland, Oregon, in 2007.</p>
          </div>
          {footerGroups.map(({ title, links }) => (
            <div key={title}>
              <h3>{title}</h3>
              {links.map(([label, href]) => (
                <Link href={href} key={href}>
                  {label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Ankur International · Frontend
            presentation
          </span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/credits">Photo credits &amp; sources</Link>
          </div>
        </div>
        <p className="footer-disclosure">
          Independent design demonstration. Stock photography is illustrative
          and does not depict Ankur’s beneficiaries. All donations and
          registrations are simulated. The demo issues no tax receipts.
        </p>
      </div>
    </footer>
  );
}
