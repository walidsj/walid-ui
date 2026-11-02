import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Kbd } from "./kbd";

describe("Kbd", () => {
  it("renders keyboard key semantics and forwards native attributes", () => {
    render(<Kbd aria-label="Command key" title="Command">⌘</Kbd>);

    expect(screen.getByLabelText("Command key")).toHaveAttribute("title", "Command");
    expect(screen.getByText("⌘").tagName).toBe("KBD");
  });
});
