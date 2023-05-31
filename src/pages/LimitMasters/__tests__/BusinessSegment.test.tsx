import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../../store";

// To Test
import { AddBusinessSegment } from "../";

// Tests
test("Renders AddBusinessSegment Screen", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddBusinessSegment />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByLabelText("Business Segment")).toBeInTheDocument();
});
