import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../../store";

// To Test
import { AddCountry } from "../";

// Tests
test("Renders AddCountry Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddCountry />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByLabelText("Country")).toBeInTheDocument();
  expect(screen.getByLabelText("SI Rating")).toBeInTheDocument();
});
