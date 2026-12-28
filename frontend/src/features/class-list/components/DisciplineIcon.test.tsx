import { captureMessage } from "@sentry/react";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { DisciplineIcon } from "./DisciplineIcon";

describe("DisciplineIcon", () => {
  it("renders the discipline's artwork", () => {
    renderWithTheme(
      <DisciplineIcon
        discipline={{
          id: "5",
          name: "Cycling",
          iconUrl: "https://example.com/cycling.png",
        }}
      />
    );
    expect(screen.getByRole("img", { name: "Cycling" })).toHaveAttribute(
      "src",
      "https://example.com/cycling.png"
    );
  });

  it("keeps a labelled placeholder when there is no artwork", () => {
    const { container } = renderWithTheme(
      <DisciplineIcon
        discipline={{ id: "5", name: "Cycling", iconUrl: null }}
      />
    );
    expect(screen.getByRole("img", { name: "Cycling" })).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  it.each(["Stretching", "Studio Sessions"])("has a color for %s", (name) => {
    renderWithTheme(
      <DisciplineIcon discipline={{ id: "1", name, iconUrl: null }} />
    );
    expect(captureMessage).not.toHaveBeenCalled();
  });
});
