import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useDocumentTitle } from "../hooks";
import PageNotFound from "../assets/media/404-error.svg";
import { useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";

const Error = () => {
  useDocumentTitle("Page Not Found");
  const navigate = useNavigate();

  return (
    <>
      <Box
        sx={{
          mt: 12,
          ml: 2,
          mr: 2,
          mb: 10,
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img src={PageNotFound} alt="404" height="500rem" />
          <Button
            variant="outlined"
            sx={{ alignSelf: "center", fontSize: "0.7rem" }}
            onClick={() => navigate("/")}
            startIcon={<HomeIcon />}
          >
            Go to Home
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default Error;
