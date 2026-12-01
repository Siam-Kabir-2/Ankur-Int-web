import { StoryDetail } from "@/features/updates/stories";
import { seed } from "@/data/seed";
export function generateStaticParams() {
  return seed.updates
    .filter((story) => story.status === "Published")
    .map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: seed.updates.find((s) => s.slug === slug)?.title ?? "Project story",
  };
}
export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StoryDetail slug={slug} />;
}
