import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AspectRatio } from "./aspect-ratio";

describe("AspectRatio", () => {
  it("defaults to a 16:9 ratio and forwards children", () => {
    render(<AspectRatio aria-label="Media preview">Preview</AspectRatio>);

    const region = screen.getByLabelText("Media preview");
    expect(region).toHaveStyle({ aspectRatio: String(16 / 9) });
    expect(region).toHaveTextContent("Preview");
  });

  it("accepts a custom ratio", () => {
    render(<AspectRatio aria-label="Square preview" ratio={1} />);

    expect(screen.getByLabelText("Square preview")).toHaveStyle({ aspectRatio: "1" });
  });
});
