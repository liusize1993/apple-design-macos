import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Toast } from "../Toast";

describe("Toast", () => {
  it("renders its content when open", () => {
    render(
      <Toast open duration={0}>
        Changes saved
      </Toast>,
    );

    expect(screen.getByText("Changes saved")).toBeTruthy();
  });

  it("does not render when closed", () => {
    render(
      <Toast open={false} duration={0}>
        Hidden toast
      </Toast>,
    );

    expect(screen.queryByText("Hidden toast")).toBeNull();
  });

  it("renders an icon and custom class", () => {
    const { container } = render(
      <Toast
        open
        duration={0}
        icon={<span>Success</span>}
        className="custom-toast"
      >
        Saved
      </Toast>,
    );

    expect(screen.getByText("Success")).toBeTruthy();
    expect(document.querySelector(".custom-toast")).toBeTruthy();
  });

  it("applies the destructive variant", () => {
    const { container } = render(
      <Toast open duration={0} variant="destructive">
        Something went wrong
      </Toast>,
    );

    expect(screen.getByText("Something went wrong")).toBeTruthy();
    expect(document.querySelector(".ad-toast--destructive")).toBeTruthy();
  });
});
