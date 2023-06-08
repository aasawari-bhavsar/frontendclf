import { GridColDef } from "@mui/x-data-grid";

import { render, screen } from "@testing-library/react";
// To Test
import { DataMaster } from "..";

// Tests
test("Renders DataMaster Component with Table", async () => {
  // Setup
  const dummyColumns: GridColDef[] = [];
  render(<DataMaster idCol="id" rows={[]} columns={dummyColumns} />);

  // Pre Expecations
  expect(screen.getByRole("grid")).toBeInTheDocument();
});
