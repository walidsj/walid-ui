import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";

describe("Pagination", () => {
  it("renders navigation landmarks with accessible labels", () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#page-1" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-2" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#page-3" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );

    expect(screen.getByRole("navigation", { name: "pagination" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to previous page" })).toHaveAttribute("href", "#page-1");
    expect(screen.getByRole("link", { name: "Go to next page" })).toHaveAttribute("href", "#page-3");
  });

  it("marks the active page and styles it as outlined", () => {
    render(<PaginationLink href="#page-2" isActive>2</PaginationLink>);

    const link = screen.getByRole("link", { name: "2" });

    expect(link).toHaveAttribute("aria-current", "page");
    expect(link).toHaveAttribute("data-active");
    expect(link).toHaveClass("border-border", "bg-background");
  });

  it("supports small links and custom navigation labels", () => {
    render(
      <Pagination aria-label="Hasil pencarian">
        <PaginationLink href="#page-1" size="sm">
          1
        </PaginationLink>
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
