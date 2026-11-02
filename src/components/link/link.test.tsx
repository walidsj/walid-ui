import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Link } from "./link";

describe("Link", () => {
  it("renders a native anchor and forwards href and attributes", () => {
    render(<Link href="/docs" target="_blank">Documentation</Link>);

    expect(screen.getByRole("link", { name: "Documentation" })).toHaveAttribute("href", "/docs");
    expect(screen.getByRole("link", { name: "Documentation" })).toHaveAttribute("target", "_blank");
  });
});
