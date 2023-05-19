import Paper from "@mui/material/Paper";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { GridColDef, GridValueGetterParams } from "@mui/x-data-grid";
import * as React from "react";
import { CardBody, LimitMaster, TabPanel } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader } from "../../store";

const a11yProps = (index: number) => {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
};

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "firstName", headerName: "First name", width: 130 },
  { field: "lastName", headerName: "Last name", width: 130 },
  {
    field: "age",
    headerName: "Age",
    type: "number",
    width: 90,
  },
  {
    field: "fullName",
    headerName: "Full name",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (params: GridValueGetterParams) =>
      `${params.row.firstName || ""} ${params.row.lastName || ""}`,
  },
];

const rows = [
  { id: 1, lastName: "Snow", firstName: "Jon", age: 35 },
  { id: 2, lastName: "Lannister", firstName: "Cersei", age: 42 },
  { id: 3, lastName: "Lannister", firstName: "Jaime", age: 45 },
  { id: 4, lastName: "Stark", firstName: "Arya", age: 16 },
  { id: 5, lastName: "Targaryen", firstName: "Daenerys", age: null },
  { id: 6, lastName: "Melisandre", firstName: null, age: 150 },
  { id: 7, lastName: "Clifford", firstName: "Ferrara", age: 44 },
  { id: 8, lastName: "Frances", firstName: "Rossini", age: 36 },
  { id: 9, lastName: "Roxie", firstName: "Harvey", age: 65 },
];

export default function LimitMasters() {
  const [value, setValue] = React.useState(0);

  useDocumentTitle("Limit Masters");

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    const name = event.target;
    console.log(name);
    setValue(newValue);
  };

  const screens = [
    {
      title: "Countries",
      rows: rows,
      columns: columns,
      addMasterRoute: "add-country",
    },
    {
      title: "Sector",
      rows: rows,
      columns: columns,
      addMasterRoute: "add-sector",
    },
    {
      title: "Sub-Sector",
      rows: rows,
      columns: columns,
      addMasterRoute: "add-sub-sector",
    },
    {
      title: "Economic Group",
      rows: rows,
      columns: columns,
      addMasterRoute: "add-economic-group",
    },
    {
      title: "Client",
      rows: rows,
      columns: columns,
      addMasterRoute: "add-client",
    },
    {
      title: "Product",
      rows: rows,
      columns: columns,
      addMasterRoute: "add-product",
    },
    {
      title: "Business Segment",
      rows: rows,
      columns: columns,
      addMasterRoute: "/add-business-segment",
    },
    {
      title: "Transaction Origin",
      rows: rows,
      columns: columns,
      addMasterRoute: "add-transaction-origin",
    },
  ];

  const dispatch = useAppDispatch();

  const navData = {
    selected: "limit-masters",
    header: "Limit Masters",
    subheader: "Limit Management - Limit Masters",
  };

  dispatch(setHeader(navData));

  return (
    <CardBody withHeader={false}>
      <Paper elevation={1}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="scrollable auto tabs example"
        >
          {screens.map((screen, index) => (
            <Tab
              key={index}
              sx={{ textTransform: "none" }}
              label={screen.title}
              {...a11yProps(index)}
            />
          ))}
        </Tabs>
      </Paper>
      {screens.map((screen, index) => (
        <TabPanel key={index} value={value} index={index}>
          <LimitMaster
            title={screen.title}
            rows={screen.rows}
            columns={screen.columns}
            addMasterRoute={screen.addMasterRoute}
          />
        </TabPanel>
      ))}
    </CardBody>
  );
}
