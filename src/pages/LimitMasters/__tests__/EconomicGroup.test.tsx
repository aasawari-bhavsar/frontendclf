import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../../store";

// To Test
import { AddEconomicGroup } from "../";

// Tests
test("Renders AddEconomicGroup Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddEconomicGroup />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByLabelText("Economic Group")).toBeInTheDocument();
});
