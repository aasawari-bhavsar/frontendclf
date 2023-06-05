import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const Footnote = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Typography variant="caption" sx={{ fontWeight: "bold" }}>
        *All figures are in USD Millions
      </Typography>
    </Box>
  );
};

export default Footnote;
