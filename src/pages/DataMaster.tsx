import Paper from "@mui/material/Paper";
import React from "react";
import { CardBody, LoadingIndicator, Master, TabPanel } from "../components";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader, setLoading } from "../store";
import { CountriesType } from "../types";
import { getDataMaster } from "../services";

import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { a11yProps } from "../utils";
import { GridColDef } from "@mui/x-data-grid";

export const countriesColumns: GridColDef[] = [
  { field: "clCountryName", headerName: "Country Name", width: 225 },
  { field: "clCountryIsoCode", headerName: "ISO Code", width: 100 },
  { field: "clCountryFCRating", headerName: "FC Rating", width: 100 },
  { field: "clCountryLCRating", headerName: "LC Rating", width: 100 },
  { field: "clSIRatingType", headerName: "SI Rating Type", width: 175 },
  {
    field: "clTransOrgRatingType",
    headerName: "Trans Org Rating Type",
    width: 175,
  },
];

const DataMaster = () => {
  const [selected, setSelected] = React.useState(0);
  const [countries, setCountries] = React.useState<CountriesType[]>([]);

  useDocumentTitle("Data Master");

  const dispatch = useAppDispatch();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    const name = event.target;
    console.log(name);
    setSelected(newValue);
  };

  React.useEffect(() => {
    const navData = {
      selected: "data-master",
      header: "Data Master",
      subheader: "Limit Management - Data Master",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  const masters = [
    {
      title: "Country",
      idCol: "clCountryId",
      columns: countriesColumns,
      rows: countries,
    },
    { title: "Sector", idCol: "id", columns: [], rows: [] },
    { title: "Client", idCol: "id", columns: [], rows: [] },
    { title: "Product", idCol: "id", columns: [], rows: [] },
  ];

  React.useEffect(() => {
    dispatch(setLoading({ isLoading: true }));
    getDataMaster("countries")
      .then((res) => {
        // console.log(res.data);
        setCountries(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
  }, [dispatch]);

  return (
    <CardBody withHeader={false}>
      <Paper elevation={1}>
        <Tabs
          value={selected}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          {masters.map((master, index) => (
            <Tab
              key={index}
              sx={{ textTransform: "none" }}
              label={master.title}
              {...a11yProps(index)}
            />
          ))}
        </Tabs>
      </Paper>
      {masters.map((master, index) => (
        <TabPanel key={index} value={selected} index={index}>
          <Master
            idCol={master.idCol}
            rows={master.rows}
            columns={master.columns}
          />
        </TabPanel>
      ))}
      <LoadingIndicator />
    </CardBody>
  );
};

export default DataMaster;
