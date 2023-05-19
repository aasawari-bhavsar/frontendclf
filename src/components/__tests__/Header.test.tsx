import { render, screen } from "@testing-library/react";

// To Test
import { Header } from "..";

// Tests
test("Renders header correctly with detail", async () => {
  // Setup
  const title = "Test title";
  const detail = "Test detail";
  render(<Header title={title} detail={detail} />);

  // Pre Expecations
  expect(screen.queryByText(title)).toBeInTheDocument();
  expect(screen.queryByText(detail)).toBeInTheDocument();
});
