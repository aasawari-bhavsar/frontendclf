import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";

const Footer: React.FC = () => {
  return (
    <Box sx={{ width: "100%" }}>
      <Paper
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
          position: "fixed",
          mt: 2,
          color: "gray",
          fontSize: "0.7rem",
          bottom: 0,
          width: "100%",
        }}
        elevation={1}
      >
        <Typography sx={{ alignSelf: "flex-start" }} variant="caption">
          © 2023 IDB Invest - All Rights Reserved.
        </Typography>
      </Paper>
    </Box>
  );
};

export default Footer;
