import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Container } from "./container";

describe("Container", () => {
  it("renders a div, forwards native attributes and merges classes", () => {
    render(
      <Container aria-label="Main content" data-testid="container" className="max-w-4xl">
        Page content
      </Container>,
    );

    const container = screen.getByTestId("container");
    expect(container.tagName).toBe("DIV");
    expect(container).toHaveAttribute("aria-label", "Main content");
    expect(container).toHaveClass("mx-auto", "max-w-4xl");
    expect(container).toHaveTextContent("Page content");
  });
});
