import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "../../store";
// To Test
import { LimitCard } from "..";

// Tests
test("Renders card body with child", async () => {
  // Setup
  const title = "Test Limit";
  const breaches = 2;
  const passed = 5;
  const alerts = 4;
  const route = "/test-route";

  render(
    <Provider store={store}>
      <BrowserRouter>
        <LimitCard
          title={title}
          breachCount={breaches}
          alertCount={alerts}
          successCount={passed}
          icon={<SignalCellularAltIcon />}
          route={route}
          active={false}
        />
      </BrowserRouter>
    </Provider>
  );

  // Pre Expecations
  expect(screen.queryByText(title)).toBeInTheDocument();
  expect(screen.queryByText(`${breaches} Breaches`)).toBeInTheDocument();
  expect(screen.queryByText(`${alerts} Alerts`)).toBeInTheDocument();
  expect(screen.queryByText(`${passed} Passed`)).toBeInTheDocument();
});
