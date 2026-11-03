import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DescriptionList } from "./description-list";

describe("DescriptionList", () => {
  it("renders semantic term and description pairs", () => {
    render(
      <DescriptionList aria-label="Account details">
        <div>
          <DescriptionList.Term>Account status</DescriptionList.Term>
          <DescriptionList.Details>Active</DescriptionList.Details>
        </div>
      </DescriptionList>,
    );

    expect(screen.getByRole("term")).toHaveTextContent("Account status");
    expect(screen.getByRole("definition")).toHaveTextContent("Active");
  });
});
