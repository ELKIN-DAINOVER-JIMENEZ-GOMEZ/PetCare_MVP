import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PetCareModal } from "./PetCareModal";

describe("PetCareModal", () => {
  it("does not render when closed", () => {
    render(<PetCareModal open={false} message="Guardado" onConfirm={vi.fn()} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows the message and calls onConfirm when its button is pressed", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(
      <PetCareModal open message="Mascota guardada" buttonLabel="Listo" onConfirm={onConfirm} />,
    );

    expect(screen.getByRole("dialog")).toHaveTextContent("Mascota guardada");
    await user.click(screen.getByRole("button", { name: "Listo" }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("requests to close when Escape is pressed", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();

    render(
      <PetCareModal open message="Guardado" onConfirm={onConfirm} onOpenChange={onOpenChange} />,
    );

    await user.keyboard("{Escape}");

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("confirms on Escape when no open-change handler is provided", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(<PetCareModal open message="Guardado" onConfirm={onConfirm} />);
    await user.keyboard("{Escape}");

    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("dismisses on backdrop click but not on content click", () => {
    const onOpenChange = vi.fn();

    render(
      <PetCareModal open message="Guardado" onConfirm={vi.fn()} onOpenChange={onOpenChange} />,
    );

    fireEvent.click(screen.getByText("Guardado"));
    expect(onOpenChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("dialog"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
