import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DescriptionDetails, DescriptionList, DescriptionTerm } from "./description-list";

describe("DescriptionList", () => {
  it("renders semantic term and description pairs", () => {
    render(
      <DescriptionList aria-label="Account details">
        <div>
          <DescriptionTerm>Account status</DescriptionTerm>
          <DescriptionDetails>Active</DescriptionDetails>
        </div>
      </DescriptionList>,
    );

    expect(screen.getByRole("term")).toHaveTextContent("Account status");
    expect(screen.getByRole("definition")).toHaveTextContent("Active");
  });
});
