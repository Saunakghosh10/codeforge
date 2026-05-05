import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { PlaceholderPage } from "@/components/dashboard/placeholder-page";

export default function JourneyPage() {
  return (
    <>
      <DashboardNav />
      <PlaceholderPage
        eyebrow="Journey"
        title="Language journey pages are ready for the next build pass."
        description="Your dashboard cards now route somewhere valid. We can turn this route into the full journey overview page next."
      />
    </>
  );
}
