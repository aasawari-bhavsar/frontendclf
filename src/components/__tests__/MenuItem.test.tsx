import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../store";
// To Test
import { MenuItem } from "..";

// Tests
test("Renders menu item with proper title when sidebar is open", async () => {
  // Setup

  const title = "Test Title";
  const mockedUsedNavigate = jest.fn();

  jest.mock("react-router-dom", () => ({
    ...(jest.requireActual("react-router-dom") as any),
    useNavigate: () => mockedUsedNavigate,
  }));

  render(
    <Provider store={store}>
      <MenuItem
        title={title}
        navigate={mockedUsedNavigate}
        open={true}
        path="/test-path"
        icon={<BrokenImageOutlinedIcon />}
      />
    </Provider>
  );

  // Pre Expecations
  expect(screen.queryByText(title)).toBeVisible();
});

test("Renders menu item with proper title when sidebar is closed", async () => {
  // Setup

  const title = "Test Title";
  const mockedUsedNavigate = jest.fn();

  jest.mock("react-router-dom", () => ({
    ...(jest.requireActual("react-router-dom") as any),
    useNavigate: () => mockedUsedNavigate,
  }));

  render(
    <Provider store={store}>
      <MenuItem
        title={title}
        navigate={mockedUsedNavigate}
        open={false}
        path="/test-path"
        icon={<BrokenImageOutlinedIcon />}
      />
    </Provider>
  );

  // Pre Expecations
  expect(screen.queryByText(title)).not.toBeVisible();
});
