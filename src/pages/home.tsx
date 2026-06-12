import { FaqPreviewSection } from "@/components/home/faq_preview_section";
import { PinnedDashboardPanel } from "@/components/home/pinned_dashboard_panel";
import { BundledDocsFooter } from "@/components/layout/bundled_docs_footer";
import { PageShell } from "@/components/layout/page_shell";
import { isApiUrlConfigured } from "@/api/client";
import { NEOTOMA_TAGLINE } from "@/lib/site_copy";

export default function HomePage() {
  const showPinnedPanel = isApiUrlConfigured();

  return (
    <div className="flex min-h-full flex-col">
      <PageShell>
        <div className="space-y-8">
          {showPinnedPanel ? <PinnedDashboardPanel /> : null}
          <header className="min-w-0">
            <h1 className="max-w-2xl text-2xl font-semibold tracking-tight text-foreground">
              {NEOTOMA_TAGLINE}
            </h1>
          </header>
          <FaqPreviewSection />
        </div>
      </PageShell>
      <BundledDocsFooter />
    </div>
  );
}
