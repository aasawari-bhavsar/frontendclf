import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../../store";

// To Test
import { AddSector } from "../";

// Tests
test("Renders AddSector Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddSector />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByLabelText("Sector")).toBeInTheDocument();
  expect(screen.getByLabelText("Economic Group")).toBeInTheDocument();
});
