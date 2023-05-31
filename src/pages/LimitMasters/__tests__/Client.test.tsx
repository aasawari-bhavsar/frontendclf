import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../../store";

// To Test
import { AddClient } from "../";

// Tests
test("Renders AddClient Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddClient />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByLabelText("Client")).toBeInTheDocument();
  expect(screen.getByLabelText("Rating")).toBeInTheDocument();
  expect(screen.getByLabelText("Economic Group")).toBeInTheDocument();
  expect(screen.getByLabelText("Rating")).toBeInTheDocument();
});
