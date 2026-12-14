import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ServiceIcon } from "./BrandLogo";

describe("ServiceIcon", () => {
  it("renders the icon mapped to a known service key", () => {
    render(<ServiceIcon iconKey="stethoscope" />);

    expect(screen.getByText("🩺")).toBeInTheDocument();
  });

  it("renders the paw fallback for an unknown service key", () => {
    render(<ServiceIcon iconKey="unknown-service" />);

    expect(screen.getByText("🐾")).toBeInTheDocument();
  });
});
