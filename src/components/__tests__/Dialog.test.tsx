import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Dialog } from "../Dialog";

describe("Dialog", () => {
  it("renders title, message, and actions when open", () => {
    render(
      <Dialog
        open
        title="Delete item?"
        message="This action cannot be undone."
        actions={[{ label: "Cancel" }, { label: "Delete" }]}
        onClose={vi.fn()}
      />,
    );

    expect(screen.getByText("Delete item?")).toBeTruthy();
    expect(screen.getByText("This action cannot be undone.")).toBeTruthy();
    expect(screen.getByText("Cancel")).toBeTruthy();
    expect(screen.getByText("Delete")).toBeTruthy();
  });

  it("does not render when closed", () => {
    render(
      <Dialog open={false} title="Hidden dialog" actions={[]} onClose={vi.fn()} />,
    );

    expect(screen.queryByText("Hidden dialog")).toBeNull();
  });

  it("calls action callback before dismissing", () => {
    const actionClick = vi.fn();
    const onClose = vi.fn();

    render(
      <Dialog
        open
        title="确认操作"
        actions={[{ label: "Confirm", onClick: actionClick }]}
        onClose={onClose}
      />,
    );

    fireEvent.click(screen.getByText("Confirm"));

    expect(actionClick).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not dismiss when the scrim is clicked by default", () => {
    const onClose = vi.fn();

    const { container } = render(
      <Dialog open title="Notice" actions={[]} onClose={onClose} />,
    );

    const scrim = container.firstElementChild;
    if (scrim) fireEvent.click(scrim);

    expect(onClose).not.toHaveBeenCalled();
  });
});
