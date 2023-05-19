import { render, screen, fireEvent  } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "../../store";
// import { user}

// To Test
import { Sidebar } from "..";

// Tests
test("Renders Open Sidebar", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <Sidebar />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.queryByText("HOME")).toBeVisible();
  expect(screen.queryByText("Basic Checks")).toBeVisible();
  expect(screen.queryByText("LIMIT MANAGEMENT")).toBeVisible();
  expect(screen.queryByText("Limit Masters")).toBeVisible();
});


test("Renders Closed Sidebar", async () => {
  // Setup
  render(
    <Provider store={store}>
      <BrowserRouter>
        <Sidebar />
      </BrowserRouter>
    </Provider>
  );

  const navbtn = screen.getAllByRole('button', {name:"drawer-btn"})
  fireEvent.click(navbtn[0]);

  expect(screen.queryByText("HOME")).not.toBeVisible();
  expect(screen.queryByText("Basic Checks")).not.toBeVisible();
  expect(screen.queryByText("LIMIT MANAGEMENT")).not.toBeVisible();
  expect(screen.queryByText("Limit Masters")).not.toBeVisible();
});
