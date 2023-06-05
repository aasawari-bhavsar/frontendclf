import * as React from "react";
import Accordion from "@mui/material/Accordion";
import Box from "@mui/material/Box";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import { CardBody, TabPanel } from "../components";
import Tab from "@mui/material/Tab";
import Paper from "@mui/material/Paper";
import Tabs from "@mui/material/Tabs";
import { a11yProps } from "../utils";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";

export const columns: GridColDef[] = [
  {
    field: "limitName",
    headerName: "Limit Name Description",
    renderCell: (params: GridRenderCellParams) => (
      <Box>
        <Typography variant="body2">{params.row.limitName}</Typography>
        <Typography variant="caption" sx={{ color: "#6c757d" }}>
          {params.row.limitDesc}
        </Typography>
      </Box>
    ),
    width: 350,
  },
  {
    field: "limitReference",
    headerName: "Limit Reference",
    width: 350,
  },
  {
    field: "limitType",
    headerName: "Limit Type",
    width: 350,
  },
];

const rows = [
  {
    id: 0,
    limitName: "EC Country",
    limitDesc: "Exposure < $100mn",
    limitReference: "5.2.6",
    limitType: "%",
  },
  {
    id: 1,
    limitName: "EC Country",
    limitDesc: "Exposure < $400mn",
    limitReference: "5.2.6",
    limitType: "%",
  },
  {
    id: 2,
    limitName: "EC Country",
    limitDesc: "Exposure <= $200mn",
    limitReference: "5.2.6",
    limitType: "%",
  },
  {
    id: 3,
    limitName: "EC Country",
    limitDesc: "Exposure < $300mn",
    limitReference: "5.2.6",
    limitType: "%",
  },
];

const LimitGroups = () => {
  const [selected, setSelected] = React.useState(0);
  const [expanded, setExpanded] = React.useState<string | false>(false);

  const dispatch = useAppDispatch();

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    const name = event.target;
    console.log(name);
    setSelected(newValue);
  };

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  useDocumentTitle("Limit Groups");

  React.useEffect(() => {
    const navData = {
      selected: "limit-groups",
      header: "Limit Groups",
      subheader: "Limit Management - Limit Groups",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <CardBody withHeader={false}>
      <Paper
        elevation={1}
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Tabs
          value={selected}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab
            key={0}
            sx={{ textTransform: "none" }}
            label="Standard"
            {...a11yProps(0)}
          />
          <Tab
            key={1}
            sx={{ textTransform: "none" }}
            label="Custom"
            {...a11yProps(1)}
          />
        </Tabs>
        <Button
          variant="outlined"
          sx={{ alignSelf: "flex-end", fontSize: "0.7rem", mb: 1, mr: 1.5 }}
        >
          + New Group
        </Button>
      </Paper>
      <TabPanel key={0} value={selected} index={0}>
        <Accordion
          expanded={expanded === "panel1"}
          onChange={handleChange("panel1")}
          sx={{ my: 0.8, p: 1 }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <Typography
              sx={{
                width: "43%",
                flexShrink: 0,
                fontSize: "1.1rem",
                fontWeight: 425,
              }}
            >
              Country and Sector Limits
            </Typography>
            <Typography sx={{ color: "text.secondary", fontWeight: 500 }}>
              7 Limits
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <DataGrid
              sx={{
                p: 2,
                mt: 2,
                "& .MuiDataGrid-footerContainer": {
                  display: "none",
                },
              }}
              rows={rows}
              columns={columns}
              rowSelection={false}
            />
          </AccordionDetails>
        </Accordion>
      </TabPanel>
    </CardBody>
  );
};

export default LimitGroups;
