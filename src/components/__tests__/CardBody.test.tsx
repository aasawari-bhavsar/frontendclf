import Typography from "@mui/material/Typography";
import { render, screen } from "@testing-library/react";
// To Test
import { CardBody } from "..";

// Tests
test("Renders card body with child", async () => {
  // Setup

  render(
    <CardBody withHeader>
      <Typography>Hello World</Typography>
    </CardBody>
  );

  // Pre Expecations
  expect(screen.queryByText("Hello World")).toBeInTheDocument();
});
