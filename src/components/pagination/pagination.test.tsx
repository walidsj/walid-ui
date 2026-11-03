import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Pagination } from "./pagination";

describe("Pagination", () => {
  it("renders navigation landmarks with accessible labels", () => {
    render(
      <Pagination>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous href="#page-1" />
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link href="#page-2" isActive>
              2
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Ellipsis />
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next href="#page-3" />
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>,
    );

    expect(screen.getByRole("navigation", { name: "pagination" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to previous page" })).toHaveAttribute("href", "#page-1");
    expect(screen.getByRole("link", { name: "Go to next page" })).toHaveAttribute("href", "#page-3");
  });

  it("marks the active page and styles it as outlined", () => {
    render(<Pagination.Link href="#page-2" isActive>2</Pagination.Link>);

    const link = screen.getByRole("link", { name: "2" });

    expect(link).toHaveAttribute("aria-current", "page");
    expect(link).toHaveAttribute("data-active");
    expect(link).toHaveClass("border-border", "bg-background");
  });

  it("supports small links and custom navigation labels", () => {
    render(
      <Pagination aria-label="Hasil pencarian">
        <Pagination.Link href="#page-1" size="sm">
          1
        </Pagination.Link>
      </Pagination>,
    );

    expect(screen.getByRole("navigation", { name: "Hasil pencarian" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "1" })).toHaveClass("h-8");
  });

  it("forwards a ref to the navigation element", () => {
    const ref = createRef<HTMLElement>();

    render(<Pagination ref={ref} />);

    expect(ref.current).toBeInstanceOf(HTMLElement);
  });
});
