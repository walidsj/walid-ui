import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VisuallyHidden } from "./visually-hidden";

describe("VisuallyHidden", () => {
  it("keeps its content available to assistive technology", () => {
    render(<VisuallyHidden>More options</VisuallyHidden>);

    expect(screen.getByText("More options")).toHaveClass("sr-only");
  });

  it("supports focus-revealed content", () => {
    render(<VisuallyHidden focusable>Skip to content</VisuallyHidden>);

    expect(screen.getByText("Skip to content")).toHaveClass("focus:not-sr-only");
  });
});
