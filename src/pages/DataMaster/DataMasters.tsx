import Paper from "@mui/material/Paper";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import React from "react";
import {
  CardBody,
  DataMaster,
  LoadingIndicator,
  TabPanel,
} from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { getDataMaster } from "../../services";
import { setHeader, setLoading } from "../../store";
import { a11yProps } from "../../utils";
import { clientColumns, countriesColumns, productColumns } from "./constants";
import { ClientType, CountriesType, ProductType } from "./types";

const DataMasters = () => {
  const [selected, setSelected] = React.useState(0);
  const [countries, setCountries] = React.useState<CountriesType[]>([]);
  const [clients, setClients] = React.useState<ClientType[]>([]);
  const [products, setProducts] = React.useState<ProductType[]>([]);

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
      title: "Countries",
      idCol: "clCountryId",
      columns: countriesColumns,
      rows: countries,
    },
    { title: "Sector", idCol: "id", columns: [], rows: [] },
    {
      title: "Client",
      idCol: "clClientId",
      columns: clientColumns,
      rows: clients,
    },
    {
      title: "Product",
      idCol: "clProdid",
      columns: productColumns,
      rows: products,
    },
  ];

  React.useEffect(() => {
    dispatch(setLoading({ isLoading: true }));
    getDataMaster("countries")
      .then((res) => {
        setCountries(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
    getDataMaster("products")
      .then((res) => {
        setProducts(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
    getDataMaster("clients")
      .then((res) => {
        setClients(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
    dispatch(setLoading({ isLoading: false }));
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
          <DataMaster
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

export default DataMasters;
