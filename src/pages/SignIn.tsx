import { useMsal } from "@azure/msal-react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Background from "../assets/media/bg4.jpg";
import Logo from "../assets/media/logos/default-light.svg";
import { loginRequest } from "../auth";
import { useDocumentTitle } from "../hooks";

const SignIn = () => {
  useDocumentTitle("Sign In");
  const { instance } = useMsal();

  const handleLogin = () => {
    instance.loginRedirect(loginRequest);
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

          <Button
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
