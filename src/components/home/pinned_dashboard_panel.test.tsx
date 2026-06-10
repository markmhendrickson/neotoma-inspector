// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { PinnedDashboardPanel } from "./pinned_dashboard_panel";

vi.mock("@/hooks/use_pinned_primitives", () => ({
  usePinnedPrimitives: vi.fn(),
}));

vi.mock("@/hooks/use_schemas", () => ({
  useSchemas: vi.fn(() => ({ data: { schemas: [] } })),
}));

import { usePinnedPrimitives } from "@/hooks/use_pinned_primitives";

const mockUsePinnedPrimitives = vi.mocked(usePinnedPrimitives);

describe("PinnedDashboardPanel", () => {
  it("returns null when there are no pins", () => {
    mockUsePinnedPrimitives.mockReturnValue({
      pins: [],
      toggle: vi.fn(),
      unpin: vi.fn(),
      isPinned: vi.fn(),
      replacePins: vi.fn(),
    });
    const { container } = render(
      <MemoryRouter>
        <PinnedDashboardPanel />
      </MemoryRouter>,
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders pin tiles when pins exist", () => {
    mockUsePinnedPrimitives.mockReturnValue({
      pins: [
        {
          href: "/entities/ent_abc",
          kind: "entity",
          label: "Test Entity",
          entity_type: "contact",
          pinned_at: "2026-06-01T00:00:00.000Z",
        },
        {
          href: "/sources/src_xyz",
          kind: "source",
          label: "My Source",
          pinned_at: "2026-06-02T00:00:00.000Z",
        },
      ],
      toggle: vi.fn(),
      unpin: vi.fn(),
      isPinned: vi.fn(),
      replacePins: vi.fn(),
    });
    render(
      <MemoryRouter>
        <PinnedDashboardPanel />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("pinned-dashboard-panel")).toBeInTheDocument();
    expect(screen.getByText("Pinned")).toBeInTheDocument();
    expect(screen.getByText("Test Entity")).toBeInTheDocument();
    expect(screen.getByText("My Source")).toBeInTheDocument();
  });
});
