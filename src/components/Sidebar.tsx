import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import IntegrationInstructionsOutlinedIcon from "@mui/icons-material/IntegrationInstructionsOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import NoteAltOutlinedIcon from "@mui/icons-material/NoteAltOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import MuiDrawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import { CSSObject, Theme, styled } from "@mui/material/styles";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/media/logos/default-light.svg";
import SmallLogo from "../assets/media/logos/default-small.svg";
import MenuItem from "./MenuItem";
import MenuItemHeader from "./MenuItemHeader";
import { useAppSelector, useAppDispatch } from "../hooks";
import { setNavOpen } from "../store";

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(12)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(13)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

const Sidebar: React.FC = () => {
  const {isOpen} = useAppSelector((state) => state.nav)
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const setOpen = (value: boolean) => {
    dispatch(setNavOpen({isOpen:value}))
  }

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <Drawer variant="permanent" open={isOpen}>
        <DrawerHeader>
          {isOpen ? (
            <img
              src={Logo}
              alt="logo"
              height={30}
              onClick={() => navigate("/")}
            />
          ) : (
            <img src={SmallLogo} alt="logo" onClick={() => navigate("/")} />
          )}
          <IconButton title="drawer-btn" onClick={() => setOpen(!isOpen)}>
            {isOpen ? (
              <ChevronLeftIcon sx={{ color: "white" }} />
            ) : (
              <ChevronRightIcon sx={{ color: "white" }} />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          <MenuItemHeader open={isOpen} title="HOME" />
          <MenuItem
            key="basic-checks"
            title="Basic Checks"
            open={isOpen}
            navigate={navigate}
            path="/basic-checks"
            icon={<NoteAltOutlinedIcon />}
          />
        </List>
        <Divider />
        <List>
          <MenuItemHeader open={isOpen} title="LIMIT MANAGEMENT" />
          <MenuItem
            key="limit-groups"
            title="Limit Groups"
            open={isOpen}
            navigate={navigate}
            path="/limit-groups"
            icon={<SpeedOutlinedIcon />}
          />
          <MenuItem
            key="limit-types"
            title="Limit Types"
            open={isOpen}
            navigate={navigate}
            path="/limit-types"
            icon={<IntegrationInstructionsOutlinedIcon />}
          />
          <MenuItem
            key="limit-masters"
            title="Limit Masters"
            open={isOpen}
            navigate={navigate}
            path="/limit-masters"
            icon={<MenuBookOutlinedIcon />}
          />
          <MenuItem
            key="data-master"
            title="Data Master"
            open={isOpen}
            navigate={navigate}
            path="/data-master"
            icon={<BrokenImageOutlinedIcon />}
          />
          <MenuItem
            key="limit-alerts"
            title="Limit Alerts"
            open={isOpen}
            navigate={navigate}
            path="/limit-alerts"
            icon={<ReportProblemOutlinedIcon />}
          />
        </List>
        <List>
          <MenuItemHeader open={isOpen} title="COMMUNICATIONS" />
          <MenuItem
            key="approvals"
            title="Approvals"
            open={isOpen}
            navigate={navigate}
            path="/approvals"
            icon={<TaskAltOutlinedIcon />}
          />
          <MenuItem
            key="notifications"
            title="Notifications"
            open={isOpen}
            navigate={navigate}
            path="/notifications"
            icon={<NotificationsNoneOutlinedIcon />}
          />
        </List>
      </Drawer>
    </Box>
  );
};

export default Sidebar;
