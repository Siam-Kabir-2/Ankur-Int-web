import { SectionMasthead } from "@/components/shared/section-masthead";
import { StoryDirectory } from "@/features/updates/stories";
export const metadata = { title: "Stories & updates" };
export default function StoriesPage() {
  return (
    <div className="container public-page">
      <SectionMasthead
        title="Stories and project updates"
        summary="Read how Ankur’s published programs are designed, from university mentorship to the Samonta Orphanage proposal."
        className="stories-masthead"
      />
      <StoryDirectory />
    </div>
  );
}
