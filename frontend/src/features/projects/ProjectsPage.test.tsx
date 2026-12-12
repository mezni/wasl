import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ProjectsPage from "./ProjectsPage";

describe("ProjectsPage", () => {
  it("renders the projects page", () => {
    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /projects/i }),
    ).toBeInTheDocument();
  });
});
