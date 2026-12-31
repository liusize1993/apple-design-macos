import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Sheet } from "../Sheet";

describe("Sheet", () => {
  it("renders title, content, and footer when open", () => {
    render(
      <Sheet
        open
        title="Settings"
        footer={<button>Save</button>}
        onClose={vi.fn()}
      >
        Sheet content
      </Sheet>,
    );

    expect(screen.getByText("Settings")).toBeTruthy();
    expect(screen.getByText("Sheet content")).toBeTruthy();
    expect(screen.getByText("Save")).toBeTruthy();
  });

  it("does not render when closed", () => {
    render(
      <Sheet open={false} onClose={vi.fn()}>
        Hidden content
      </Sheet>,
    );

    expect(screen.queryByText("Hidden content")).toBeNull();
  });

  it("renders leading and trailing actions", () => {
    render(
      <Sheet
        open
        actions={{
          leading: <span>Back</span>,
          trailing: <span>Done</span>,
        }}
        onClose={vi.fn()}
      />,
    );

    expect(screen.getByText("Back")).toBeTruthy();
    expect(screen.getByText("Done")).toBeTruthy();
  });

  it("renders content with sheet variant", () => {
    const { container } = render(
      <Sheet open variant="sheet" onClose={vi.fn()}>
        Content
      </Sheet>,
    );

    expect(screen.getByText("Content")).toBeTruthy();
    expect(document.querySelector(".ad-sheet")).toBeTruthy();
  });
});
