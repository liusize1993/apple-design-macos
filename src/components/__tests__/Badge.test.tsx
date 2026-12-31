import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "../Badge";

describe("Badge", () => {
  it("renders the count", () => {
    render(<Badge count={5} />);

    expect(screen.getByText("5")).toBeTruthy();
  });

  it("renders the maximum with a plus suffix when count exceeds max", () => {
    render(<Badge count={120} max={99} />);

    expect(screen.getByText("99+")).toBeTruthy();
  });

  it("renders zero count", () => {
    render(<Badge count={0} />);

    expect(screen.getByText("0")).toBeTruthy();
  });

  it("renders a custom class", () => {
    const { container } = render(
      <Badge count={3} className="custom-badge" />,
    );

    expect(container.querySelector(".custom-badge")).toBeTruthy();
  });
});
