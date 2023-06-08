import { GridColDef } from "@mui/x-data-grid";
import { render, screen } from "@testing-library/react";

// To Test
import { AccordionTable } from "../";

// Tests
test("Renders AccordionTable Component when not expanded", async () => {
  // Setup
  const DummyColumns: GridColDef[] = [];
  render(
    <AccordionTable
      title="Test Accordion Header"
      limits={7}
      expanded={false}
      handleChange={(panel: string) =>
        (event: React.SyntheticEvent, isExpanded: boolean) =>
          console.log(panel, event, isExpanded)}
      columns={DummyColumns}
      rows={[]}
    />
  );

  expect(screen.getByText("Test Accordion Header")).toBeInTheDocument();
  expect(screen.getByText("7 Limits")).toBeInTheDocument();
});

test("Renders AccordionTable Component when expanded", async () => {
  // Setup
  const dummyColumns: GridColDef[] = [];
  render(
    <AccordionTable
      title="Test Accordion Header"
      limits={7}
      expanded="Test Accordion Header"
      handleChange={(panel: string) =>
        (event: React.SyntheticEvent, isExpanded: boolean) =>
          console.log(panel, event, isExpanded)}
      columns={dummyColumns}
      rows={[]}
    />
  );

  expect(screen.getByText("Test Accordion Header")).toBeInTheDocument();
  expect(screen.getByText("7 Limits")).toBeInTheDocument();
  expect(screen.getByRole("grid")).toBeInTheDocument();
});
