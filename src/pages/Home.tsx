import Box from "@mui/material/Box";
import * as React from "react";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";
import { callMsGraph } from "../graphcall";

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
    callMsGraph()
      .then((response) => console.log(response))
      .catch((e) => {
        console.log(e);
      });
  }, [dispatch]);
  return (
    <>
      <Box sx={{ display: "flex" }}>Home Page</Box>
    </>
  );
}
