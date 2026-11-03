import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Empty } from "./empty";

describe("Empty", () => {
  it("provides a heading and description for empty content", () => {
    render(
      <Empty>
        <Empty.Title>No reports yet</Empty.Title>
        <Empty.Description>Create a report to see it here.</Empty.Description>
      </Empty>,
    );

    expect(screen.getByRole("heading", { name: "No reports yet" })).toBeInTheDocument();
    expect(screen.getByText("Create a report to see it here.")).toBeInTheDocument();
  });
});
