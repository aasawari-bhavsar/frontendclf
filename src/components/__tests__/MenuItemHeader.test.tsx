import { render, screen } from "@testing-library/react";
// To Test
import { MenuItemHeader } from "..";

// Tests
test("Renders menu item header with proper title when sidebar is open", async () => {
  // Setup
  const title = "Test title"

  render(<MenuItemHeader title={title} open={true} />);

  // Pre Expecations
  expect(screen.queryByText(title)).toBeVisible();
});


test("Renders menu item header without title when sidebar is closed", async () => {
  // Setup

  const title = "Test title"
  render(<MenuItemHeader title={title} open={false} />);

  // Pre Expecations
  expect(screen.queryByText(title)).not.toBeVisible();
});
