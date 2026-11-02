import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Empty, EmptyDescription, EmptyTitle } from "./empty";

describe("Empty", () => {
  it("provides a heading and description for empty content", () => {
    render(
      <Empty>
        <EmptyTitle>No reports yet</EmptyTitle>
        <EmptyDescription>Create a report to see it here.</EmptyDescription>
      </Empty>,
    );

    expect(screen.getByRole("heading", { name: "No reports yet" })).toBeInTheDocument();
    expect(screen.getByText("Create a report to see it here.")).toBeInTheDocument();
  });
});
