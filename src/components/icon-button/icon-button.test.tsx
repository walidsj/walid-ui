import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IconButton } from "./icon-button";

describe("IconButton", () => {
  it("requires and exposes an accessible name", () => {
    render(<IconButton aria-label="Close dialog">×</IconButton>);

    expect(screen.getByRole("button", { name: "Close dialog" })).toBeInTheDocument();
  });

  it("uses the selected square size", () => {
    render(<IconButton aria-label="Open menu" size="sm">☰</IconButton>);

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveClass("size-8", "p-0");
  });
});
