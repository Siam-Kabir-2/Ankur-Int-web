import { SiteLink as Link } from "@/components/layout/site-link";
import {
  ArrowUpRight,
  BookOpen,
  FileCheck2,
  HandHeart,
  Heart,
  UsersRound,
} from "lucide-react";
import { AnimatedMarqueeHero } from "@/components/ui/hero-3";
import { Photo } from "@/components/shared/common";
import { ScrollReveals } from "@/components/shared/scroll-reveals";
import { FeaturedProjects } from "@/features/projects/featured-projects";
import { Newsletter } from "@/features/organization/newsletter";
import { HomeEvent, LatestUpdates } from "@/features/updates/home-feed";
import { organization, projects } from "@/data/seed";

const photoOrder = ["stem", "health", "samonta", "aus", "relief", "water"];
const featuredSubjects = photoOrder.flatMap((id) => {
  const project = projects.find((record) => record.id === id);
  return project ? [project] : [];
});
const heroImages = featuredSubjects.map(({ id, image }) => ({
  src: image,
  position: id === "samonta" ? "57% center" : undefined,
}));

const involvement = [
  { title: "Volunteer", href: "/volunteer", icon: UsersRound },
  { title: "Partner with Ankur", href: "/partners", icon: HandHeart },
  { title: "Try the giving demo", href: "/donate", icon: Heart },
];

export default function Home() {
  return (
    <>
      <AnimatedMarqueeHero
        tagline={`Founded in Portland · ${organization.founded.slice(0, 4)}`}
        title={
          <>
            Portland to <span>Bangladesh.</span>
          </>
        }
        description="Ankur International’s published work includes education, healthcare, disaster relief, and support for children and mothers."
        ctaText="Explore our work"
        ctaHref="#archive-title"
        secondaryAction={{ text: "About Ankur", href: "/about" }}
        images={heroImages}
        imageCredit={
          <Link href="/credits">Illustrative photography · View credits</Link>
        }
      />

      <section
        className="container section archive-section"
        aria-labelledby="archive-title"
        data-reveal
      >
        <div className="heading-with-action">
          <div className="section-heading">
            <h2 id="archive-title">Explore the project archive</h2>
            <p>
              Published proposals and programs from education to flood response.
            </p>
          </div>
          <Link href="/projects" className="text-link">
            All projects <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <FeaturedProjects />
        <p className="archive-note">
          Project descriptions reflect published information. Current activity
          and funding status are pending confirmation.
        </p>
      </section>

      <section className="home-causes section" aria-labelledby="causes-title">
        <div className="container home-causes-grid" data-reveal>
          <div>
            <p className="eyebrow">Areas of work</p>
            <h2 id="causes-title">What does Ankur work on?</h2>
            <p className="home-section-copy">
              Ankur’s published history describes a volunteer-led mission to
              support children, mothers, and people facing crisis.
            </p>
            <a
              href={organization.source}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Read Ankur’s published history{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className="home-cause-list">
            {featuredSubjects.map(({ id, category }) => (
              <li key={id}>
                <Link
                  href={`/projects?category=${encodeURIComponent(category)}`}
                >
                  {category}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="container section"
        aria-labelledby="scholarship-title"
      >
        <div className="home-story" data-reveal>
          <Photo
            src="/images/classroom.jpg"
            alt="Students in a classroom, shown as illustrative stock photography"
          />
          <div className="home-story-copy">
            <p className="eyebrow">
              <BookOpen size={17} aria-hidden="true" /> Undergraduate
              scholarship
            </p>
            <h2 id="scholarship-title">Scholarships with mentorship</h2>
            <p>
              Ankur’s published undergraduate program describes financial
              support alongside academic and career mentorship for university
              students in Bangladesh. Current application details need
              confirmation.
            </p>
            <Link
              href="/stories/opportunity-through-education"
              className="text-link"
            >
              Read the program overview{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="container section-sm home-news"
        aria-labelledby="updates-title"
      >
        <div className="home-news-grid">
          <div>
            <div className="heading-with-action">
              <h2 id="updates-title">Program updates</h2>
              <Link href="/updates" className="text-link">
                All updates
              </Link>
            </div>
            <LatestUpdates />
          </div>
          <div>
            <div className="heading-with-action">
              <h2>Demo events</h2>
              <Link href="/events" className="text-link">
                All events
              </Link>
            </div>
            <HomeEvent />
          </div>
        </div>
      </section>

      <section
        className="home-support section"
        aria-labelledby="involvement-title"
      >
        <div className="container home-support-grid" data-reveal>
          <div>
            <h2 id="involvement-title">Ways to take part</h2>
            <p className="home-section-copy">
              Confirm current volunteer and partnership opportunities directly
              with Ankur.
            </p>
            <div className="home-involvement-links">
              {involvement.map(({ title, href, icon: Icon }) => (
                <Link href={href} key={href}>
                  <Icon size={19} aria-hidden="true" />
                  {title}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <div className="home-transparency">
            <FileCheck2 size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>Sources and sample reports</h3>
            <p>
              Each published project links to its source and shows its
              verification status. Financial reports in this presentation use
              sample data.
            </p>
            <Link href="/impact" className="text-link">
              See the reporting preview{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container section-sm">
        <Newsletter />
        <p className="archive-note">
          Ankur describes its nonprofit status on its{" "}
          <a
            className="underline"
            href={organization.source}
            target="_blank"
            rel="noreferrer"
          >
            official website
          </a>
          .
        </p>
      </section>
      <ScrollReveals />
    </>
  );
}
