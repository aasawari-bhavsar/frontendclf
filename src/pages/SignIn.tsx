import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import * as React from "react";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useSnackbar } from "notistack";
import { useState } from "react";
import Background from "../assets/media/bg4.jpg";
import Logo from "../assets/media/logos/default-light.svg";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { login } from "../store";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";

// TODO: Write Unit test

const SignIn = () => {
  useDocumentTitle("Sign In");
  const { instance } = useMsal();

  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log({
      email: data.get("email"),
      password: data.get("password"),
    });
    enqueueSnackbar("Logged in Successfully!", {
      variant: "success",
      autoHideDuration: 2000,
    });
    localStorage.setItem("name", "Shubham Singh");
    localStorage.setItem("email", "shubham@yodaplus.com");
    localStorage.setItem("accessToken", "qwer3");
    localStorage.setItem("refreshToken", "12344");

    const authData = {
      name: "Shubham Singh",
      email: "shubham@yodaplus.com",
      accessToken: "qwer3",
      refreshToken: "12344",
      isLoggedIn: true,
    };
    dispatch(login(authData));
  };

  // React.useEffect(() => {
  //   instance.loginPopup(loginRequest);
  // }, [instance])

  const handleLogin = () => {
    // if (loginType === "popup") {
    instance.loginPopup(loginRequest);
    // } else if (loginType === "redirect") {
    instance.loginRedirect(loginRequest);
    // }
  };

  return (
    <Box
      style={{
        backgroundImage: `url(${Background})`,
        backgroundSize: "cover",
        background: "attachment",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          mr: "2rem",
          px: 10,
        }}
      >
        <Box mb={1}>
          <img src={Logo} alt="logo" height={40} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: "normal", color: "white" }}>
          A member of the Inter-American Development Bank Group
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "white",
          p: 12,
          borderRadius: 3,
          ml: "2rem",
          my: 15,
          boxShadow: 10,
          width: "18rem",
        }}
      >
        <Box
          sx={{
            alignItems: "stretch",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 500, mb: 1 }}>
              No Account Signed In
            </Typography>
            <Typography variant="body2" sx={{ color: "grey", mb: 4 }}>
              Please Sign In to continue
            </Typography>
          </Box>

          {/* <TextField
            variant="outlined"
            placeholder="Email"
            size="small"
            sx={{ width: "100%", mb: 3 }}
            required
            id="email"
            name="email"
            autoComplete="email"
            autoFocus
            type="email"
          />
          <TextField
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            size="small"
            sx={{ width: "100%", mb: 5 }}
            required
            name="password"
            id="password"
            autoComplete="current-password"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          /> */}
          <Button
            // type="submit"
            variant="contained"
            size="medium"
            onClick={handleLogin}
            sx={{ width: "100%", mb: 10 }}
          >
            Sign In
          </Button>
          <Typography
            variant="body2"
            sx={{ color: "grey", mb: 4, textAlign: "center", width: "100%" }}
          >
            © 2023 IDB Invest - All Rights Reserved.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default SignIn;
