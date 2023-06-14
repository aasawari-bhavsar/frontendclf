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
import {
  clientColumns,
  countriesColumns,
  productColumns,
  sectorColumns,
} from "./constants";
import { ClientType, CountriesType, ProductType, SectorType } from "./types";

const DataMasters = () => {
  const [selected, setSelected] = React.useState(0);
  const [countries, setCountries] = React.useState<CountriesType[]>([]);
  const [sectors, setSectors] = React.useState<SectorType[]>([]);
  const [clients, setClients] = React.useState<ClientType[]>([]);
  const [products, setProducts] = React.useState<ProductType[]>([]);

  useDocumentTitle("Data Master");

  const dispatch = useAppDispatch();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    event.preventDefault();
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
      columns: countriesColumns,
      rows: countries,
    },
    { title: "Sector", columns: sectorColumns, rows: sectors },
    {
      title: "Client",
      columns: clientColumns,
      rows: clients,
    },
    {
      title: "Product",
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
    getDataMaster("sectors")
      .then((res) => {
        setSectors(res.data);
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
          <DataMaster rows={master.rows} columns={master.columns} />
        </TabPanel>
      ))}
      <LoadingIndicator />
    </CardBody>
  );
};

export default DataMasters;
