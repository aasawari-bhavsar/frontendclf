import { render, screen } from "@testing-library/react";
import * as dayjs from "dayjs";
import { Provider } from "react-redux";
import { store } from "../../store";
// To Test
import { BasicChecksHeader } from "..";

// Tests
test("Renders Basic checks header correctly with date time and stats", async () => {
  // Setup

  render(
    <Provider store={store}>
      <BasicChecksHeader />
    </Provider>
  );

  // Pre Expecations
  expect(
    screen.queryByText(`${dayjs().toDate().toDateString()} | Daily Run`)
  ).toBeInTheDocument();
  expect(screen.queryByText(`0/0 Alerts`)).toBeInTheDocument();
  expect(screen.queryByText(`0/0 Breaches`)).toBeInTheDocument();
});
