import { SectionMasthead } from "@/components/shared/section-masthead";
import { EventsDirectory } from "@/features/events/events";
export const metadata = { title: "Events & community" };
export default function EventsPage() {
  return (
    <div className="container public-page">
      <SectionMasthead
        title="Community events"
        label="Sample calendar"
        summary="Browse example gatherings and try registering for an event. The calendar and bookings are part of the demo."
        image={{
          src: "/images/classroom.jpg",
          alt: "People seated in a classroom, shown in an illustrative stock photograph",
        }}
      >
        <a href="#event-list" className="masthead-action">
          Browse sample events
        </a>
      </SectionMasthead>
      <EventsDirectory />
    </div>
  );
}
