import { SiteLink as Link } from "@/components/layout/site-link";
import { notFound } from "next/navigation";
import { Breadcrumb, EmptyState, PageIntro } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
export function generateStaticParams() {
  return ["mission", "team"].map((section) => ({ section }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return { title: section === "mission" ? "Our mission" : "Our team" };
}
export default async function AboutSection({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!["mission", "team"].includes(section)) notFound();
  return (
    <div className="container pb-24">
      <Breadcrumb
        current={section}
        parent={{ label: "About Ankur", href: "/about" }}
      />
      <PageIntro
        title={
          section === "mission"
            ? "Care when it matters. Opportunity that lasts."
            : "People brought together by purpose."
        }
        eyebrow={section === "mission" ? "Our mission" : "Our team"}
      >
        {section === "mission"
          ? "Ankur’s published mission connects emergency assistance with education, healthcare, and support for vulnerable people."
          : "Ankur’s work is connected by people who care. Approved current team profiles have not been provided for this presentation."}
      </PageIntro>
      {section === "mission" ? (
        <div className="prose">
          <section>
            <h2>The focus of the work</h2>
            <p>
              The organization’s mission includes assistance for people affected
              by floods, cold waves, and other natural disasters; support and
              training for vulnerable children and women; and healthcare and
              education for disadvantaged communities.
            </p>
            <a
              href="https://ankurintl.org/our-mission/"
              target="_blank"
              rel="noreferrer"
            >
              Read the official mission
            </a>
          </section>
          <section>
            <h2>From purpose to projects</h2>
            <p>
              Explore the published initiatives and their source information.
              This presentation keeps current activity, funding, and outcomes
              clearly marked when confirmation is pending.
            </p>
            <Button asChild>
              <Link
                href="/projects"
                style={{ color: "white", textDecoration: "none" }}
              >
                Explore our work
              </Link>
            </Button>
          </section>
        </div>
      ) : (
        <EmptyState
          title="Team information pending confirmation"
          description="Verified roles, biographies, and approved portraits will be added once confirmed. No team members or endorsements have been invented."
        >
          <Button asChild variant="outline">
            <Link href="/contact">Contact information</Link>
          </Button>
        </EmptyState>
      )}
    </div>
  );
}
