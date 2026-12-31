import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { EmptyState } from "../EmptyState";

describe("EmptyState", () => {
  it("renders title, message, and icon", () => {
    render(
      <EmptyState
        title="No results"
        message="Try another search."
        icon={<span>Search icon</span>}
      />,
    );

    expect(screen.getByText("No results")).toBeTruthy();
    expect(screen.getByText("Try another search.")).toBeTruthy();
    expect(screen.getByText("Search icon")).toBeTruthy();
  });

  it("renders the action button and calls onClick", () => {
    const onClick = vi.fn();

    render(
      <EmptyState
        title="No results"
        actionLabel="Try again"
        onClick={onClick}
      />,
    );

    fireEvent.click(screen.getByText("Try again"));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("supports the symbolInCircle variant", () => {
    const { container } = render(
      <EmptyState title="Empty" variant="symbolInCircle" />,
    );

    expect(screen.getByText("Empty")).toBeTruthy();
    expect(container.firstElementChild).toBeTruthy();
  });

  it("supports the titleAndSubtitle variant", () => {
    render(
      <EmptyState
        title="Nothing here"
        message="Add an item to get started."
        variant="titleAndSubtitle"
      />,
    );

    expect(screen.getByText("Nothing here")).toBeTruthy();
    expect(screen.getByText("Add an item to get started.")).toBeTruthy();
  });
});
