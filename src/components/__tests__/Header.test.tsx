import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../store";
// To Test
import { Header } from "..";

// Tests
test("Renders header correctly with detail", async () => {
  // Setup
  const title = "Test title";
  const detail = "Test detail";
  render(
    <Provider store={store}>
      <Header title={title} detail={detail} />
    </Provider>
  );

  // Pre Expecations
  expect(screen.queryByText(title)).toBeInTheDocument();
  expect(screen.queryByText(detail)).toBeInTheDocument();
});
