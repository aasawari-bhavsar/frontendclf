import Box from "@mui/material/Box";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";

export default function Home() {
  useDocumentTitle("Home");
  const dispatch = useAppDispatch();

  const navData = {
    selected: "home",
    header: "Home",
    subheader: "",
  };

  dispatch(setHeader(navData));
  return (
    <>
      <Box sx={{ display: "flex" }}>
        Home Page
      </Box>
    </>
  );
}
