import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { InputGroup, InputGroupAddon } from "./input-group";

describe("InputGroup", () => {
  it("composes decorative addons with an input", () => {
    const { container } = render(
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <Input aria-label="Website" />
      </InputGroup>,
    );

    expect(screen.getByRole("textbox", { name: "Website" })).toBeInTheDocument();
    expect(container.querySelector("[aria-hidden='true']")).toHaveTextContent("https://");
  });

  it("can expose a meaningful addon to assistive technology", () => {
    render(<InputGroupAddon aria-label="Currency">USD</InputGroupAddon>);

    expect(screen.getByLabelText("Currency")).toHaveTextContent("USD");
  });
});
