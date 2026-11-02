import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusIndicator } from "./status-indicator";

describe("StatusIndicator", () => {
  it("renders a status label and hides the decorative dot from assistive technology", () => {
    const { container } = render(<StatusIndicator variant="success">Operational</StatusIndicator>);

    expect(screen.getByText("Operational")).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass("bg-success-foreground");
  });

  it("supports semantic variants", () => {
    const { container } = render(<StatusIndicator variant="danger">Unavailable</StatusIndicator>);

    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass("bg-danger");
  });
});
