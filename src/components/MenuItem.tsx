import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import * as React from "react";
import { NavigateFunction } from "react-router-dom";
import { useAppSelector } from "../hooks";

type MenuItemProps = {
  title: string;
  open: boolean;
  navigate: NavigateFunction;
  path: string;
  icon: React.ReactNode;
};

const MenuItemComponent = (props: MenuItemProps) => {
  const { title, open, navigate, path, icon } = props;
  const { selected } = useAppSelector((state) => state.nav);
  const isActive = selected === path.split("/")[1];

  return (
    <ListItem
      disablePadding
      sx={{ display: "block" }}
      onClick={() => navigate(path)}
    >
      <ListItemButton
        sx={{
          minHeight: 48,
          justifyContent: open ? "initial" : "center",
          // pr: 2.5,
          ml: 2,
          // mr:1,
          borderRadius: "20px",
          borderTopRightRadius: "0px",
          borderBottomRightRadius: "0px",
          backgroundColor: isActive ? "white" : "transparent",
          "&:hover": {
            backgroundColor: isActive ? "white" : "transparent",
          },
        }}
      >
        <ListItemIcon
          sx={{
            minWidth: 0,
            mr: open ? 1 : "auto",
            justifyContent: "center",
            color: isActive ? "primary.main" : "white",
          }}
        >
          {icon}
        </ListItemIcon>
        <ListItemText
          primary={title}
          sx={{
            opacity: open ? 1 : 0,
            color: isActive ? "primary.main" : "white",
          }}
        />
      </ListItemButton>
    </ListItem>
  );
};

const MenuItem = React.memo(MenuItemComponent);

export default MenuItem;
