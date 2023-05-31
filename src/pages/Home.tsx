import Box from "@mui/material/Box";
import * as React from "react";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";

export default function Home() {
  useDocumentTitle("Home");
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    const navData = {
      selected: "home",
      header: "Home",
      subheader: "",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);
  return (
    <>
      <Box sx={{ display: "flex" }}>Home Page</Box>
    </>
  );
}
