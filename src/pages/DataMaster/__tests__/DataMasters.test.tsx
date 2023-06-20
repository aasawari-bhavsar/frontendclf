import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../store";

// To Test
import { DataMasters } from "../";

// Tests
test("Renders DataMasters Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <DataMasters />
    </Provider>
  );

  const CountriesTab = screen.getByLabelText("Countries");
  expect(CountriesTab).toBeInTheDocument();
  const ClientTab = screen.getByLabelText("Client");
  expect(ClientTab).toBeInTheDocument();
  const ProductTab = screen.getByLabelText("Product");
  expect(ProductTab).toBeInTheDocument();
  const SectorTab = screen.getByLabelText("Sector");
  expect(SectorTab).toBeInTheDocument();
});
