import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Spinner } from "./spinner";

describe("Spinner", () => {
  it("exposes a status and a customizable accessible label", () => {
    render(<Spinner label="Saving changes" />);

    expect(screen.getByRole("status", { name: "Saving changes" })).toBeInTheDocument();
  });

  it("uses the requested size", () => {
    render(<Spinner size="lg" />);

    expect(screen.getByRole("status")).toHaveClass("size-7", "border-[3px]");
  });
});
