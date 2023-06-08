import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import * as React from "react";
import { AccordionTable, CardBody, TabPanel } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader } from "../../store";
import { useNavigate } from "react-router-dom";
import { a11yProps } from "../../utils";

const columns: GridColDef[] = [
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
  const navigate = useNavigate();

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    event.preventDefault();
    setSelected(newValue);
  };

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      event.preventDefault();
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
          onClick={() => navigate("/add-limit-group")}
        >
          + New Group
        </Button>
      </Paper>
      <TabPanel key={0} value={selected} index={0}>
        <AccordionTable
          title="Country and Sector Limit"
          limits={7}
          expanded={expanded}
          handleChange={handleChange}
          columns={columns}
          rows={rows}
        />
        <AccordionTable
          title="Client Limit"
          limits={6}
          expanded={expanded}
          handleChange={handleChange}
          columns={columns}
          rows={rows}
        />
        <AccordionTable
          title="Rating Limit"
          limits={7}
          expanded={expanded}
          handleChange={handleChange}
          columns={columns}
          rows={rows}
        />
        <AccordionTable
          title="Business Limit"
          limits={7}
          expanded={expanded}
          handleChange={handleChange}
          columns={columns}
          rows={rows}
        />
        <AccordionTable
          title="Product Limit"
          limits={6}
          expanded={expanded}
          handleChange={handleChange}
          columns={columns}
          rows={rows}
        />
      </TabPanel>
      <TabPanel key={1} value={selected} index={1}>
        <AccordionTable
          title="Limit Group 1"
          limits={7}
          expanded={expanded}
          handleChange={handleChange}
          columns={columns}
          rows={rows}
          checkType="Weekly Check on Portfolio"
          startDate="Mar 1 2022"
          endDate="Apr 1 2023"
        />
        <AccordionTable
          title="Limit Group 2"
          limits={5}
          expanded={expanded}
          handleChange={handleChange}
          columns={columns}
          rows={rows}
          checkType="Daily Check on Transactions"
          startDate="Mar 1 2022"
          endDate="Apr 1 2023"
        />
      </TabPanel>
    </CardBody>
  );
};

export default LimitGroups;
