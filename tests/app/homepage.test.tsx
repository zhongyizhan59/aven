import React from "react";
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the approved Aven hero headline", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", {
        name: /a quieter standard for clean living\./i,
      }),
    ).toBeInTheDocument();
  });

  it("renders both primary hero actions", () => {
    render(<HomePage />);
    expect(
      screen.getAllByRole("link", { name: /discover the robot/i })[0],
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /book a private demo/i })[0],
    ).toBeInTheDocument();
  });

  it("renders the approved brand and closing sections", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", {
        name: /designed to disappear into the rhythm of home\./i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /bring quiet precision home\./i,
      }),
    ).toBeInTheDocument();
  });

  it("exposes landmark navigation and descriptive metadata content", () => {
    render(<HomePage />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByText(/quiet order for refined living/i)).toBeInTheDocument();
  });
});
