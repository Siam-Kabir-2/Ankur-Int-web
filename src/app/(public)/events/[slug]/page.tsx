import { EventDetail } from "@/features/events/events";
import { seed } from "@/data/seed";
export function generateStaticParams() {
  return seed.events
    .filter((event) => event.status !== "Draft")
    .map(({ slug }) => ({ slug }));
}
export const metadata = { title: "Community event preview" };
export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="container">
      <EventDetail slug={slug} />
    </div>
  );
}
