import { render, screen } from "@testing-library/react";

// To Test
import { BasicChecksHeader } from "..";

// Tests
test("Renders Basic checks header correctly with date time and stats", async () => {
  // Setup
  const date = "Mar, 7 2023";
  const time = "8:30AM";
  const total = 30;
  const alerts = 4;
  const breaches = 5;
  render(
    <BasicChecksHeader
      date={date}
      time={time}
      total={total}
      alerts={alerts}
      breaches={breaches}
    />
  );


  // Pre Expecations
  expect(screen.queryByText(`${date} at ${time} | Daily Run`)).toBeInTheDocument();
  expect(screen.queryByText(`${alerts}/${total} Alerts`)).toBeInTheDocument();
  expect(screen.queryByText(`${breaches}/${total} Breaches`)).toBeInTheDocument();
});
