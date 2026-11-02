import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InlineCode } from "./inline-code";

describe("InlineCode", () => {
  it("renders code semantics and forwards attributes", () => {
    render(<InlineCode data-testid="snippet" title="Package name">@walidsj/react-ui</InlineCode>);

    expect(screen.getByTestId("snippet").tagName).toBe("CODE");
    expect(screen.getByTestId("snippet")).toHaveAttribute("title", "Package name");
    expect(screen.getByText("@walidsj/react-ui")).toBeInTheDocument();
  });
});
