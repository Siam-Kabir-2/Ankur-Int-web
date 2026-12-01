"use client";

import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ArrowUpRight,
  CalendarDays,
  CircleCheck,
  MapPin,
  Search,
} from "lucide-react";
import { SiteLink as Link } from "@/components/layout/site-link";
import { useDemo } from "@/providers/demo-provider";
import { formatDate } from "@/domain/rules";
import {
  Badge,
  Breadcrumb,
  DemoNotice,
  EmptyState,
} from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import type { CommunityEvent, EventRegistration } from "@/domain/models";

const eventViews = ["Upcoming", "Past"] as const;
const monthName = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});
const eventTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
  timeZoneName: "short",
});

function placesRemaining(
  event: CommunityEvent,
  registrations: EventRegistration[],
) {
  return Math.max(
    0,
    event.capacity -
      registrations
        .filter((record) => record.eventId === event.id)
        .reduce((total, record) => total + record.attendees, 0),
  );
}

function DayTile({ date }: { date: string }) {
  const day = new Date(date);
  return (
    <time className="date-tile" dateTime={date} aria-hidden="true">
      <span>{monthName.format(day)}</span>
      <strong>{day.getUTCDate()}</strong>
    </time>
  );
}

export function EventsDirectory() {
  const { state } = useDemo();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof eventViews)[number]>("Upcoming");
  const [category, setCategory] = useState("All");
  const events = state.events
    .filter(
      (event) =>
        event.status === status &&
        (category === "All" || event.category === category) &&
        `${event.title} ${event.location}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      status === "Upcoming"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date),
    );

  return (
    <section
      id="event-list"
      className="archive-browser"
      aria-labelledby="event-list-heading"
    >
      <div className="browse-topline">
        <h2 id="event-list-heading">Sample calendar</h2>
        <span aria-live="polite">
          {events.length} {events.length === 1 ? "event" : "events"}
        </span>
      </div>
      <DemoNotice compact>
        All event dates and registrations are illustrative. Demo bookings stay
        in this browser.
      </DemoNotice>
      <div className="browse-controls event-filters">
        <label className="field search-field">
          Search events
          <span className="search-input">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by event or location"
            />
          </span>
        </label>
        <label className="field">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {["All", "Community", "Volunteering", "Education"].map((option) => (
              <option key={option} value={option}>
                {option === "All" ? "All categories" : option}
              </option>
            ))}
          </select>
        </label>
        <div className="segmented" role="group" aria-label="Event date">
          {eventViews.map((view) => (
            <button
              type="button"
              key={view}
              aria-pressed={view === status}
              onClick={() => setStatus(view)}
            >
              {view}
            </button>
          ))}
        </div>
      </div>
      {events.length ? (
        <ul className="event-list">
          {events.map((event) => (
            <li key={event.id} className="event-list-row">
              <DayTile date={event.date} />
              <div>
                <p>{event.category} · Sample event</p>
                <h3>
                  <Link href={`/events/${event.slug}`}>{event.title}</Link>
                </h3>
                <div className="event-row-meta">
                  <time dateTime={event.date}>{formatDate(event.date)}</time>
                  <span>{event.location}</span>
                </div>
              </div>
              <span className="project-card-arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No events match your filters"
          description="Try another search or choose a different event view."
        >
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setStatus("Upcoming");
            }}
          >
            Reset filters
          </Button>
        </EmptyState>
      )}
    </section>
  );
}

export function EventDetail({ slug }: { slug: string }) {
  const { state, repository } = useDemo();
  const event = state.events.find(
    (record) => record.slug === slug && record.status !== "Draft",
  );
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const closeConfirmation = useRef<HTMLButtonElement>(null);

  if (!event)
    return (
      <div className="section">
        <EmptyState
          title="Event not available"
          description="This sample event may be a draft or may have been reset."
        >
          <Button asChild>
            <Link href="/events">All events</Link>
          </Button>
        </EmptyState>
      </div>
    );
  const remaining = placesRemaining(event, state.registrations);
  const maxAttendees = Math.min(5, remaining);
  const project = state.projects.find(
    (record) => record.id === event.projectId,
  );

  function register(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    const form = formEvent.currentTarget;
    const current = repository.getSnapshot();
    const currentEvent = current.events.find(
      (record) => record.id === event?.id,
    );
    if (!currentEvent || currentEvent.status !== "Upcoming") {
      setErrors({ form: "Registration is closed for this sample event." });
      return;
    }
    const capacity = Math.min(
      5,
      placesRemaining(currentEvent, current.registrations),
    );
    if (capacity === 0) {
      setErrors({ form: "This sample event is full." });
      return;
    }
    const schema = z.object({
      name: z.string().trim().min(2, "Enter a sample name."),
      email: z.email("Enter a valid sample email."),
      attendees: z.coerce
        .number()
        .int()
        .min(1, "Enter at least one attendee.")
        .max(capacity, `Enter up to ${capacity} attendees.`),
    });
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      setErrors(
        Object.fromEntries(
          result.error.issues.map((issue) => [
            String(issue.path[0]),
            issue.message,
          ]),
        ),
      );
      const first = form.elements.namedItem(
        String(result.error.issues[0].path[0]),
      );
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    repository.update(
      (snapshot) => ({
        ...snapshot,
        registrations: [
          ...snapshot.registrations,
          {
            id: crypto.randomUUID(),
            eventId: currentEvent.id,
            attendees: result.data.attendees,
            status: "Registered",
          },
        ],
      }),
      "A local sample event registration was added.",
    );
    setErrors({});
    setDone(true);
    requestAnimationFrame(() => closeConfirmation.current?.focus());
  }

  return (
    <div className="event-detail-page">
      <Breadcrumb
        current="Sample event"
        parent={{ label: "Events", href: "/events" }}
      />
      <header className="event-detail-heading">
        <DayTile date={event.date} />
        <div>
          <Badge>{event.category} · Sample event</Badge>
          <h1>{event.title}</h1>
          <p>{event.description}</p>
        </div>
      </header>
      <div className="detail-grid">
        <div className="prose">
          <div className="event-detail-meta">
            <span>
              <CalendarDays size={18} aria-hidden="true" />
              <time dateTime={event.date}>
                {formatDate(event.date)}
                {event.date.includes("T") &&
                  ` · ${eventTime.format(new Date(event.date))}`}
              </time>
            </span>
            <span>
              <MapPin size={18} aria-hidden="true" />
              {event.location}
            </span>
          </div>
          <section>
            <h2>Sample agenda</h2>
            <ul className="event-agenda">
              {event.agenda.map((item, index) => (
                <li key={`${index}-${item}`}>{item}</li>
              ))}
            </ul>
          </section>
          {project && (
            <section>
              <h2>Related project</h2>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </section>
          )}
        </div>
        <aside className="panel sticky-panel project-support">
          <h2>Demo registration</h2>
          <p>
            {event.status === "Past"
              ? "This sample event has ended."
              : `${remaining} sample places remaining. No real registration is created.`}
          </p>
          <Button
            className="w-full my-4"
            disabled={event.status === "Past" || remaining <= 0}
            onClick={() => {
              setDone(false);
              setErrors({});
              setOpen(true);
            }}
          >
            {event.status === "Past"
              ? "Registration closed"
              : remaining <= 0
                ? "Sample event is full"
                : "Try registration"}
          </Button>
          <DemoNotice compact>
            Registration is a local simulation. No email is sent.
          </DemoNotice>
        </aside>
      </div>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title={
          done ? "Demo registration complete" : "Register for this sample event"
        }
        description="Use sample details. Personal information is not stored or submitted."
      >
        {done ? (
          <div className="form-stack">
            <CircleCheck
              size={38}
              className="text-primary"
              aria-hidden="true"
            />
            <p>
              The anonymous attendee count for {event.title} was saved in this
              browser.
            </p>
            <Button ref={closeConfirmation} onClick={() => setOpen(false)}>
              Back to the event
            </Button>
          </div>
        ) : (
          <form className="form-stack" onSubmit={register} noValidate>
            <label className="field">
              Sample name
              <input
                name="name"
                aria-label="Sample name"
                autoComplete="off"
                placeholder="Sample Supporter"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "event-name-error" : undefined}
              />
              {errors.name && (
                <span id="event-name-error" className="field-error">
                  {errors.name}
                </span>
              )}
            </label>
            <label className="field">
              Sample email
              <input
                name="email"
                aria-label="Sample email"
                autoComplete="off"
                type="email"
                placeholder="supporter@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email ? "event-email-error" : undefined
                }
              />
              {errors.email && (
                <span id="event-email-error" className="field-error">
                  {errors.email}
                </span>
              )}
            </label>
            <label className="field">
              Number of attendees
              <input
                name="attendees"
                type="number"
                min={1}
                max={maxAttendees}
                defaultValue={1}
                aria-invalid={!!errors.attendees}
                aria-describedby={
                  errors.attendees ? "event-attendees-error" : undefined
                }
              />
              {errors.attendees && (
                <span id="event-attendees-error" className="field-error">
                  {errors.attendees}
                </span>
              )}
            </label>
            {errors.form && (
              <p className="field-error" role="alert">
                {errors.form}
              </p>
            )}
            <Button type="submit">Complete demo registration</Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
