import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import * as React from "react";
import {
  BasicChecksHeader,
  CardBody,
  LimitCard,
  LoadingIndicator,
  Footnote,
} from "../../components";
import { useAppDispatch, useAppSelector, useDocumentTitle } from "../../hooks";
import { getBasicCheck, getBasicChecksList } from "../../services";
import { setHeader, setLoading, setStats } from "../../store";
import { businessSegmentcolumns } from "./constants";
import { CheckDataType } from "./types";
import { useSnackbar } from "notistack";

const BusinessSegment = () => {
  useDocumentTitle("Business Segment Limit");

  const [alertCount, setAlertCount] = React.useState(0);
  const [breachCount, setBreachCount] = React.useState(0);
  const [successCount, setSuccessCount] = React.useState(0);
  const [records, setRecords] = React.useState([]);

  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const { selectedDate } = useAppSelector((state) => state.basicCheck);

  React.useEffect(() => {
    let data: CheckDataType;
    dispatch(setLoading({ isLoading: true }));
    getBasicChecksList(selectedDate)
      .then((res) => {
        data = res.data;
        const stats = {
          totalAlert: data.totalAlert,
          totalBreach: data.totalBreach,
          totalChecks: data.totalChecks,
          totalPassed: data.totalPassed,
        };
        dispatch(setStats(stats));
      })
      .catch((err) => {
        console.log(err);
        enqueueSnackbar("Error Fetching Stats !", { variant: "error" });
      });
    getBasicCheck("businessSegment", selectedDate)
      .then((res) => {
        const data = res.data;
        console.log(data);
        setAlertCount(data.alertCount);
        setBreachCount(data.breachCount);
        setSuccessCount(data.successCount);
        const limitData = data.limitData.map((element: any, index: number) => {
          return {
            ...element,
            id: index,
          };
        });
        setRecords(limitData);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
        enqueueSnackbar("Error Fetching Data !", { variant: "error" });
        dispatch(setLoading({ isLoading: false }));
      });
  }, [selectedDate, dispatch, enqueueSnackbar]);

  React.useEffect(() => {
    const navData = {
      selected: "basic-checks",
      header: "Basic Checks",
      subheader: "Home - Basic Checks - Business Segment Limit",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <Box sx={{ mt: 12, ml: 4, mr: 2, mb: 10 }}>
      <BasicChecksHeader />
      <CardBody withHeader>
        <LimitCard
          title="Business Segment Limit"
          breachCount={breachCount}
          alertCount={alertCount}
          successCount={successCount}
          icon={<SignalCellularAltIcon />}
          route="#"
          active={true}
        />
        <DataGrid
          sx={{ p: 2, mt: 2 }}
          rows={records}
          columns={businessSegmentcolumns}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 5 },
            },
          }}
          pageSizeOptions={[5, 10]}
          rowSelection={false}
        />
        <Footnote />
      </CardBody>
      <LoadingIndicator />
    </Box>
  );
};

export default BusinessSegment;
