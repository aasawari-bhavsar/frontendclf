import Paper from "@mui/material/Paper";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import * as React from "react";
import { ApprovalActions, CardBody, TabPanel } from "../components";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";

const approvalCols: GridColDef[] = [
  { field: "limitType", headerName: "Limit Type" },
  { field: "limitFor", headerName: "Limit For" },
  { field: "baseValue", headerName: "Base Value" },
  { field: "tempValue", headerName: "Temp Value" },
  { field: "expirationDate", headerName: "Expiration Date" },
  { field: "note", headerName: "Note" },
  {
    field: "action",
    headerName: "Choose Actions",
    align: "center",
    renderCell: () => {
      return <ApprovalActions />;
    },
  },
];

const Approvals = () => {
  useDocumentTitle("Approvals");

  const dispatch = useAppDispatch();

  React.useEffect(() => {
    const navData = {
      selected: "approvals",
      header: "Approvals",
      subheader: "Communications - Approvals",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);
  return (
    <CardBody withHeader={false}>
      <Paper elevation={1}>
        <Tabs variant="scrollable" scrollButtons="auto">
          <Tab sx={{ textTransform: "none" }} label="Beaches With Limits" />
        </Tabs>
      </Paper>
      <TabPanel value={0} index={0}>
        <DataGrid columns={approvalCols} rows={[]} rowSelection={false} />
      </TabPanel>
    </CardBody>
  );
};

export default Approvals;
