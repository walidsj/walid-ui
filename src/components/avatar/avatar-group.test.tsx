import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AvatarGroup } from "./avatar-group";

describe("AvatarGroup", () => {
  it("exposes its group name and renders an overflow count", () => {
    render(
      <AvatarGroup aria-label="Project contributors">
        <span aria-label="Olivia">OM</span>
        <AvatarGroup.Count aria-label="3 more contributors">+3</AvatarGroup.Count>
      </AvatarGroup>,
    );

    expect(screen.getByRole("group", { name: "Project contributors" })).toBeInTheDocument();
    expect(screen.getByText("+3")).toBeInTheDocument();
  });
});
