import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../store";

// To Test
import { AddLimitCard } from "../";

// Tests
test("Renders AddLimitCard Component", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <AddLimitCard
          title="Test Add Limit"
          handleSubmit={(event: React.FormEvent<HTMLFormElement>) =>
            event.preventDefault()
          }
        />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByText("Test Add Limit")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();

  expect(screen.getByLabelText("Limit Name")).toBeInTheDocument();
  expect(screen.getByLabelText("Limit Type Parameter")).toBeInTheDocument();

  expect(
    screen.getByRole("spinbutton", { name: "Limit Value" })
  ).toBeInTheDocument();

  expect(screen.getByLabelText("Effective Start Date")).toBeInTheDocument();
  expect(screen.getByLabelText("Effective End Date")).toBeInTheDocument();
  expect(screen.getByLabelText("Effective End Date")).toBeDisabled();

  expect(screen.getByLabelText("Yes")).toBeInTheDocument();
  expect(screen.getByLabelText("No")).toBeInTheDocument();

  const tempLimit = screen.getByLabelText("Temp Limit");

  expect(screen.getByLabelText("Permanent Limit")).toBeInTheDocument();
  expect(tempLimit).toBeInTheDocument();

  fireEvent.click(tempLimit);

  expect(screen.getByLabelText("Effective End Date")).not.toBeDisabled();
});
