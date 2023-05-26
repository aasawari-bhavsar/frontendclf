import Box from "@mui/material/Box";
import * as React from "react";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";

export default function LimitGroups() {
  useDocumentTitle("Limit Groups");

  const dispatch = useAppDispatch();

  React.useEffect(() => {
    const navData = {
      selected: "limit-groups",
      header: "Limit Groups",
      subheader: "Limit Management - Limit Groups",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <>
      <Box sx={{ display: "flex" }}></Box>
    </>
  );
}
