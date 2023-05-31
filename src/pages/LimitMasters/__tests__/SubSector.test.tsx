import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../../store";

// To Test
import { AddSubSector } from "../";

// Tests
test("Renders AddSubSector Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddSubSector />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByLabelText("Sub-Sector")).toBeInTheDocument();
});
