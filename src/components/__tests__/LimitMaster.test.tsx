import { GridColDef } from "@mui/x-data-grid";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";

// To Test
import { LimitMaster } from "..";

// Tests
test("Renders LimitMaster Tab correctly", async () => {
  // Setup
  const title = "Countries";

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Name", width: 130 },
  ];

  const rows = [
    { id: 1, name: "Jon" },
    { id: 2, name: "Cersei" },
  ];

  const addMasterRoute = "/test-route";

  render(
    <BrowserRouter>
      <LimitMaster
        title={title}
        columns={columns}
        rows={rows}
        addMasterRoute={addMasterRoute}
      />
    </BrowserRouter>
  );

  const addMasterBtn = await screen.findByText(`+ ${title}`);

  expect(screen.queryByText(title)).toBeInTheDocument();

  expect(addMasterBtn).toBeInTheDocument();
});
