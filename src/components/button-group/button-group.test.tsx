import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import { ButtonGroup } from "./button-group";

describe("ButtonGroup", () => {
  it("groups actions with an accessible name", () => {
    render(
      <ButtonGroup aria-label="Document actions">
        <Button>Save</Button>
        <Button variant="outline">Cancel</Button>
      </ButtonGroup>,
    );

    expect(screen.getByRole("group", { name: "Document actions" })).toBeInTheDocument();
  });

  it("supports vertical layout", () => {
    render(<ButtonGroup aria-label="Actions" orientation="vertical" />);

    expect(screen.getByRole("group", { name: "Actions" })).toHaveAttribute("data-orientation", "vertical");
  });
});
