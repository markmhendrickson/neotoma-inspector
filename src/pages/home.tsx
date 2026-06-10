import { Link } from "react-router-dom";
import { isApiUrlConfigured, MISSING_API_URL_MESSAGE } from "@/api/client";
import { PageShell } from "@/components/layout/page_shell";
import { PinnedDashboardPanel } from "../components/home/pinned_dashboard_panel";
import { ConversationsSection } from "../components/home/conversations_section";
import { ActivitySection } from "../components/home/activity_section";
import { IssuesSection } from "../components/home/issues_section";
import { EntitiesSection } from "../components/home/entities_section";
import { EntityTypesSection } from "../components/home/entity_types_section";
import { ObservationsSection } from "../components/home/observations_section";
import { SourcesSection } from "../components/home/sources_section";
import { RelationshipsSection } from "../components/home/relationships_section";
import { TimelineSection } from "../components/home/timeline_section";

export default function HomePage() {
  if (!isApiUrlConfigured()) {
    return (
      <PageShell title="Home">
        <div className="rounded-lg border p-6 text-center">
          <p className="mb-4 text-muted-foreground">{MISSING_API_URL_MESSAGE}</p>
          <Link to="/settings" className="text-sm font-medium underline underline-offset-4">
            Open Settings
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell title="Home">
      <PinnedDashboardPanel />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <ConversationsSection />
        <ActivitySection />
        <IssuesSection />
        <EntitiesSection />
        <EntityTypesSection />
        <ObservationsSection />
        <SourcesSection />
        <RelationshipsSection />
        <TimelineSection />
      </div>
    </PageShell>
  );
}
