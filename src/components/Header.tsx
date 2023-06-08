import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useSnackbar } from "notistack";
import * as React from "react";
import avatar from "../assets/media/logos/300-1.jpg";
import { useAppSelector } from "../hooks";
import { useMsal } from "@azure/msal-react";

type HeaderProps = {
  title: string;
  detail: string;
};

const useWindowWidth = () => {
  const [width, setWidth] = React.useState(0);
  React.useLayoutEffect(() => {
    function updateWidth() {
      setWidth(window.innerWidth);
    }
    window.addEventListener("resize", updateWidth);
    updateWidth();
    return () => window.removeEventListener("resize", updateWidth);
  }, []);
  return width;
};

const Header = (props: HeaderProps) => {
  const { title, detail } = props;

  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  );
  const width = useWindowWidth();

  const { isOpen } = useAppSelector((state) => state.nav);

  const { enqueueSnackbar } = useSnackbar();
  const { instance } = useMsal();

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const clearCredentials = () => {
    // localStorage.clear();
    enqueueSnackbar("Logged out Successfully!", {
      variant: "success",
      autoHideDuration: 2000,
    });
    instance.logoutPopup({
      mainWindowRedirectUri: "/",
    });
  };

  return (
    <Box sx={{ flexGrow: 1, display: "flex" }}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "white",
          position: "fixed",
          top: 0,
          zIndex: 100,
        }}
      >
        <Toolbar
          sx={{
            "&.MuiToolbar-root": {
              width: isOpen ? `${width * 0.0531}rem` : `${width * 0.0587}rem`,
            },
          }}
        >
          <Typography
            variant="body1"
            component="div"
            sx={{
              flexGrow: 1,
              color: "black",
              fontWeight: "bold",
              fontSize: "1.2rem",
            }}
          >
            {title}
            <Typography variant="body2" sx={{ color: "gray" }}>
              {detail}
            </Typography>
          </Typography>
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="Remy Sharp" src={avatar} />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              <MenuItem key="Logout" onClick={handleCloseUserMenu}>
                <ButtonBase onClick={clearCredentials} sx={{ pt: 0, pb: 0 }}>
                  <Typography textAlign="center">Logout</Typography>
                </ButtonBase>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;
