import Paper from "@mui/material/Paper";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useSnackbar } from "notistack";
import * as React from "react";
import {
  CardBody,
  LimitMaster,
  LoadingIndicator,
  TabPanel,
} from "../../components";
import { useAppDispatch, useAppSelector, useDocumentTitle } from "../../hooks";
import { getLimitMasterDetails } from "../../services";
import { setHeader, setLoading, setSelectedTab } from "../../store";
import { a11yProps } from "../../utils";
import { businessSegmentColumns, countryColumns } from "./constants";
import { ResponseType } from "./types";

export default function LimitMasters() {
  const { selectedTab } = useAppSelector((state) => state.limitMaster);
  const [countryRows, setCountryRows] = React.useState<ResponseType[]>([]);
  const [businessSegmentRows, setBusinessSegmentRows] = React.useState<
    ResponseType[]
  >([]);

  useDocumentTitle("Limit Masters");
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    event.preventDefault();
    dispatch(setSelectedTab({ selectedTab: newValue }));
  };

  const screens = [
    {
      title: "Countries",
      rows: countryRows,
      columns: countryColumns,
      addMasterRoute: "/add-country",
    },
    // {
    //   title: "Sector",
    //   rows: businessSegmentRows,
    //   columns: [],
    //   addMasterRoute: "/add-sector",
    // },
    // {
    //   title: "Sub-Sector",
    //   rows: businessSegmentRows,
    //   columns: [],
    //   addMasterRoute: "/add-sub-sector",
    // },
    // {
    //   title: "Economic Group",
    //   rows: businessSegmentRows,
    //   columns: [],
    //   addMasterRoute: "/add-economic-group",
    // },
    // {
    //   title: "Client",
    //   rows: businessSegmentRows,
    //   columns: [],
    //   addMasterRoute: "/add-client",
    // },
    // {
    //   title: "Product",
    //   rows: businessSegmentRows,
    //   columns: [],
    //   addMasterRoute: "/add-product",
    // },
    {
      title: "Business Segment",
      rows: businessSegmentRows,
      columns: businessSegmentColumns,
      addMasterRoute: "/add-business-segment",
    },
  ];

  React.useEffect(() => {
    dispatch(setLoading({ isLoading: true }));
    getLimitMasterDetails("segmentLimit")
      .then((res) => {
        const data = res.data.map((element: any, index: number) => {
          return {
            ...element,
            id: index,
          };
        });
        setBusinessSegmentRows(data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
        enqueueSnackbar("Error Fetching Data !", { variant: "error" });
        dispatch(setLoading({ isLoading: false }));
      });
    getLimitMasterDetails("countryLimit").then((res) => {
      const data = res.data.map((element: any, index: number) => {
        return {
          ...element,
          id: index,
        };
      });
      setCountryRows(data);
      dispatch(setLoading({ isLoading: false }));
    });
  }, [dispatch, enqueueSnackbar]);

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Limit Masters",
      subheader: "Limit Management - Limit Masters",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <CardBody withHeader={false}>
      <Paper elevation={1}>
        <Tabs
          value={selectedTab}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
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
        <TabPanel key={index} value={selectedTab} index={index}>
          <LimitMaster
            title={screen.title}
            rows={screen.rows}
            columns={screen.columns}
            addMasterRoute={screen.addMasterRoute}
          />
        </TabPanel>
      ))}
      <LoadingIndicator />
    </CardBody>
  );
}
