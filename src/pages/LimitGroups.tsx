import Box from "@mui/material/Box";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";

export default function LimitGroups() {
  useDocumentTitle("Limit Groups");

  const dispatch = useAppDispatch();

  const navData = {
    selected: "limit-groups",
    header: "Limit Groups",
    subheader: "Limit Management - Limit Groups",
  };

  dispatch(setHeader(navData));

  return (
    <>
      <Box sx={{ display: "flex" }}></Box>
    </>
  );
}
