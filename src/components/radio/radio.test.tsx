import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Radio } from "./radio";
import { RadioGroup } from "../radio-group";

describe("Radio", () => {
  it("renders a native radio control with its accessible name", () => {
    render(
      <RadioGroup aria-label="Plans"><label><Radio value="standard" />Standard plan</label></RadioGroup>,
    );

    expect(screen.getByRole("radio", { name: "Standard plan" })).toBeInTheDocument();
  });

  it("preserves disabled state", () => {
    render(<RadioGroup aria-label="Plans"><Radio aria-label="Unavailable option" value="unavailable" disabled /></RadioGroup>);

    expect(screen.getByRole("radio", { name: "Unavailable option" })).toHaveAttribute("aria-disabled", "true");
  });
});
