import Paper from "@mui/material/Paper";
import React from "react";
import { CardBody, LoadingIndicator, TabPanel, Master } from "../components";
import { useAppDispatch, useDocumentTitle } from "../hooks";
import { setHeader } from "../store";

import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";

const a11yProps = (index: number) => {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
};

const DataMaster = () => {
  const [selected, setSelected] = React.useState(0);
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
    { title: "Country", columns: [], rows: [] },
    { title: "Sector", columns: [], rows: [] },
    { title: "Client", columns: [], rows: [] },
    { title: "Product", columns: [], rows: [] },
  ];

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
          <Master rows={master.rows} columns={master.columns} />
        </TabPanel>
      ))}
      <LoadingIndicator />
    </CardBody>
  );
};

export default DataMaster;
