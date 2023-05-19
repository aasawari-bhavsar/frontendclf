import { render, screen } from "@testing-library/react";

// To Test
import { Footer } from "..";

// Tests
test("Renders footer correctly with IDB copyright", async () => {
  // Setup
  const text = "© 2023 IDB Invest - All Rights Reserved.";

  render(<Footer />);

  // Pre Expecations
  expect(screen.queryByText(text)).toBeInTheDocument();
});
