import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../../store";

// To Test
import { AddProduct } from "../";

// Tests
test("Renders AddProduct Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddProduct />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByLabelText("Product")).toBeInTheDocument();
  expect(screen.getByLabelText("Product Type")).toBeInTheDocument();
  expect(screen.getByLabelText("Client")).toBeInTheDocument();
});
