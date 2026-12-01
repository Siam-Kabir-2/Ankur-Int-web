import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  HandHeart,
  Heart,
  Mail,
  UsersRound,
} from "lucide-react";
import { SiteLink as Link } from "@/components/layout/site-link";
import { SectionMasthead } from "@/components/shared/section-masthead";
import { InquiryForm } from "@/features/organization/inquiry-form";
import { ShareAction } from "@/features/organization/share-action";
import { organization } from "@/data/seed";
import { formatDate } from "@/domain/rules";

const pages: Record<
  string,
  {
    title: string;
    summary: string;
    label?: string;
    image?: { src: string; alt: string };
  }
> = {
  about: {
    title: "About Ankur International",
    summary:
      "Ankur was founded in Portland in 2007. Its published mission focuses on vulnerable children, mothers, and people facing critical circumstances.",
    image: {
      src: "/images/community.jpg",
      alt: "Children in an illustrative stock photograph",
    },
  },
  "get-involved": {
    title: "Get involved with Ankur",
    summary:
      "Explore volunteering, partnerships, and giving. Use Ankur’s official contact page to confirm current opportunities.",
    image: {
      src: "/images/classroom.jpg",
      alt: "A group in a classroom, shown in an illustrative stock photograph",
    },
  },
  volunteer: {
    title: "Volunteer with Ankur",
    summary:
      "Explore outreach, education, and event support through a sample application.",
  },
  partners: {
    title: "Partner with Ankur",
    summary:
      "Explore a sample inquiry about sponsorship, employer matching, or community partnerships.",
  },
  contact: {
    title: "Contact Ankur",
    summary:
      "Use Ankur’s official website for real inquiries, or try the sample contact form below.",
  },
  privacy: {
    title: "Demo privacy",
    summary:
      "How this presentation handles form inputs and local demo records.",
  },
  terms: {
    title: "Demo terms",
    summary: "The scope of this independent frontend presentation.",
  },
  credits: {
    title: "Sources and photo credits",
    summary:
      "Find the published sources, stock photography credits, and identity assets behind this presentation.",
  },
};

const involvement = [
  {
    title: "Volunteer",
    description:
      "Explore sample roles in outreach, mentoring, and event support.",
    href: "/volunteer",
    icon: UsersRound,
  },
  {
    title: "Partner with Ankur",
    description:
      "Try an inquiry about sponsorship, employer matching, or community partnerships.",
    href: "/partners",
    icon: HandHeart,
  },
  {
    title: "Try the giving demo",
    description: "Choose an initiative and review a sample contribution.",
    href: "/donate",
    icon: Heart,
  },
  {
    title: "Browse sample events",
    description: "See the demo calendar and try an event registration.",
    href: "/events",
    icon: CalendarDays,
  },
];

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  return {
    title: Object.hasOwn(pages, page) ? pages[page].title : "Page not found",
  };
}

export default async function InformationPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  if (!Object.hasOwn(pages, page)) notFound();
  const info = pages[page];
  const formKind =
    page === "volunteer" || page === "contact"
      ? page
      : page === "partners"
        ? "partner"
        : null;
  const mastheadAction =
    page === "about" ? (
      <a
        href={organization.source}
        target="_blank"
        rel="noreferrer"
        className="masthead-action"
      >
        Read Ankur’s history <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    ) : page === "get-involved" ? (
      <a href="#ways-to-help" className="masthead-action">
        See ways to help <ArrowDown size={17} aria-hidden="true" />
      </a>
    ) : null;

  return (
    <div className="container public-page info-page">
      <SectionMasthead {...info}>{mastheadAction}</SectionMasthead>
      {page === "about" && (
        <>
          <dl className="about-facts">
            <div>
              <dt>Founded</dt>
              <dd>{formatDate(organization.founded)}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{organization.location}</dd>
            </div>
            <div>
              <dt>Published nonprofit status</dt>
              <dd>U.S. 501(c)(3)</dd>
            </div>
          </dl>
          <section className="about-mission">
            <div>
              <h2>Who Ankur works to support</h2>
              <p>
                Ankur’s published mission includes education, healthcare,
                disaster assistance, and support for the needs of children and
                mothers. Current operating details are pending confirmation.
              </p>
              <Link href="/projects" className="text-link">
                Browse the published projects{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="evidence-list about-links">
              <Link href="/about/mission">
                <span>
                  <strong>Ankur’s published mission</strong>
                  <small>See the work and the official source</small>
                </span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <Link href="/about/team">
                <span>
                  <strong>Team information</strong>
                  <small>Current profiles are pending confirmation</small>
                </span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <Link href="/contact">
                <span>
                  <strong>Contact</strong>
                  <small>Find Ankur’s official contact page</small>
                </span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </>
      )}
      {page === "get-involved" && (
        <section id="ways-to-help" aria-labelledby="ways-title">
          <div className="browse-topline">
            <h2 id="ways-title">Ways to help</h2>
          </div>
          <div className="involvement-grid">
            {involvement.map(({ title, description, href, icon: Icon }) => (
              <Link href={href} key={href} className="involvement-card">
                <div>
                  <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
                  <ArrowUpRight size={20} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
          <div className="share-bar">
            <div>
              <h3>Share the project archive</h3>
              <p>Copy a link to the published initiatives.</p>
            </div>
            <ShareAction />
          </div>
        </section>
      )}
      {formKind && (
        <div className="inquiry-layout">
          <aside className="inquiry-contact">
            <Mail size={25} strokeWidth={1.6} aria-hidden="true" />
            <h2>Contact Ankur directly</h2>
            <p>
              Confirm openings, requirements, or partnership availability
              through the official contact page.
            </p>
            <a
              className="text-link"
              href="https://ankurintl.org/contact-us/"
              target="_blank"
              rel="noreferrer"
            >
              Open official contact page{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </aside>
          <InquiryForm kind={formKind} />
        </div>
      )}
      {page === "privacy" && (
        <div className="prose">
          <section>
            <h2>What stays in your browser</h2>
            <p>
              This prototype stores sample project edits, simulated
              contributions, anonymous registration counts, volunteer interests,
              and non-sensitive preferences in localStorage under the key
              “ankur-demo-v1”. It is a temporary demonstration workspace.
            </p>
            <h3>What we don’t save</h3>
            <p>
              Names, email addresses, dedication messages, and inquiry text
              entered in public forms are not saved to browser persistence or
              sent to Ankur. Do not enter sensitive or real payment information.
            </p>
            <h3>Resetting the demonstration</h3>
            <p>
              Use the reset control in the admin Settings screen, or clear this
              site’s browser storage, to restore the seed data.
            </p>
            <Link href="/admin/settings">Open demo settings</Link>
          </section>
          <section>
            <h2>Future production policy</h2>
            <p>
              A production platform needs an approved organizational privacy
              policy, secure authentication, consent and retention controls,
              processor agreements, and server-side access enforcement. This
              page describes only the demonstration and is not Ankur’s official
              privacy policy.
            </p>
          </section>
        </div>
      )}
      {page === "terms" && (
        <div className="prose">
          <section>
            <h2>Frontend demonstration only</h2>
            <p>
              This is an independent design and engineering presentation. It is
              not the official Ankur website and does not accept money, issue
              tax receipts, book events, deliver messages, or establish
              volunteer or scholarship relationships.
            </p>
            <h3>Illustrative records</h3>
            <p>
              Dashboard figures, event dates, registrations, expense approvals,
              fund allocations, and local edits are demonstration data. UI role
              switching does not enforce security.
            </p>
            <h3>Organizational information</h3>
            <p>
              Published facts are linked to Ankur’s official website. Current
              program eligibility, financial information, and operational status
              must be confirmed with the organization.
            </p>
            <a href="https://ankurintl.org/" target="_blank" rel="noreferrer">
              Visit the official Ankur website
            </a>
          </section>
        </div>
      )}
      {page === "credits" && (
        <div className="prose">
          <section>
            <h2>Organizational sources</h2>
            <p>
              Reviewed November 20, 2026. Summaries preserve the original
              mission while avoiding unsupported claims about current outcomes.
            </p>
            <div className="record-list">
              {[
                ["Organizational history", "https://ankurintl.org/about-us/"],
                ["Mission", "https://ankurintl.org/our-mission/"],
                [
                  "Samonta Orphanage",
                  "https://ankurintl.org/project/samonta-orphanage/",
                ],
                [
                  "Undergraduate Scholarship",
                  "https://ankurintl.org/project/about-aus-scholarships/",
                ],
                [
                  "Help Bangladesh",
                  "https://ankurintl.org/project/help-bangladesh/",
                ],
                [
                  "Social welfare archive",
                  "https://ankurintl.org/category/social-welfare-projects/",
                ],
              ].map(([name, href]) => (
                <a key={href} href={href} target="_blank" rel="noreferrer">
                  {name}
                </a>
              ))}
            </div>
          </section>
          <section>
            <h2>Photography & identity</h2>
            <p>
              All stock photography is illustrative and does not depict Ankur’s
              beneficiaries, facilities, or activities. No person shown is
              identified as a recipient of Ankur support. Publication beyond
              this client presentation requires checking identifiable-person
              permissions for the intended context.
            </p>
            <p>
              Stock images are served locally from Unsplash downloads under the{" "}
              <a
                href="https://unsplash.com/license"
                target="_blank"
                rel="noreferrer"
              >
                Unsplash License
              </a>
              . Images: community (photo-1488521787991-ed7bbaae773c), classroom
              (photo-1509062522246-3755977927d7), education
              (photo-1503676260728-1c00da094a0b), healthcare
              (photo-1576091160399-112ba8d25d1d), water
              (photo-1437482078695-73f5ca6c96e2), flood (Iqro Rinaldi,
              jE_XQeC788s). The flood photograph was taken in Jakarta, Indonesia
              in 2025 and is used only to illustrate the subject of flood
              response.
            </p>
            <p>
              Ankur’s logo is sourced from its official website and is used here
              solely to identify the organization in this requested
              presentation. Manrope and Inter are locally hosted under the SIL
              Open Font License.
            </p>
          </section>
          <section>
            <h2>What is illustrative?</h2>
            <p>
              All dashboard transactions, giving totals, fund balances, event
              dates, and locally authored records. Project overviews use
              published sources; current status and results remain pending
              confirmation.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
