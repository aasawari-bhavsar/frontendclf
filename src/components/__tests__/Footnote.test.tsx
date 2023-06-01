import { render, screen } from "@testing-library/react";

// To Test
import { Footnote } from "..";

// Tests
test("Renders footnote correctly with msg", async () => {
  // Setup
  const text = "*All figures are in USD Millions";

  render(<Footnote />);

  // Pre Expecations
  expect(screen.queryByText(text)).toBeInTheDocument();
});
