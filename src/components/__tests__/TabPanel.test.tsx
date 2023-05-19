import Typography from "@mui/material/Typography";
import { render, screen } from "@testing-library/react";
// To Test
import { TabPanel } from "..";

// Tests
test("Renders TabPanel with child element", async () => {
  // Setup
  const child = "Test"

  render(
    <TabPanel index={0} value={0}>
      <Typography>{child}</Typography>
    </TabPanel>
  );

  // Pre Expecations
  expect(screen.queryByText(child)).toBeInTheDocument();
});
