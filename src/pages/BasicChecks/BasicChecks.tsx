import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import Box from "@mui/material/Box";
import * as React from "react";
import {
  BasicChecksHeader,
  LimitCard,
  LoadingIndicator,
} from "../../components";
import { useAppDispatch, useAppSelector, useDocumentTitle } from "../../hooks";
import { getBasicChecksList } from "../../services";
import { setHeader, setLoading, setStats } from "../../store";
import { initialState } from "./constants";
import { CheckDataType } from "./types";
import { useSnackbar } from "notistack";

export default function BasicChecks() {
  const { selectedDate } = useAppSelector((state) => state.basicCheck);

  useDocumentTitle("Basic Checks");

  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const [listData, setListData] = React.useState<CheckDataType>(initialState);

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
        setListData(data);
        dispatch(setLoading({ isLoading: false }));
        dispatch(setStats(stats));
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
      subheader: "Home - Basic Checks",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <Box sx={{ mt: 12, ml: 4, mr: 2, mb: 10 }}>
      <BasicChecksHeader />
      <Box sx={{ p: 2, mt: 2 }}>
        <LimitCard
          key={0}
          title="Country Limit"
          breachCount={listData.countryLimit.breachCount}
          alertCount={listData.countryLimit.alertCount}
          successCount={listData.countryLimit.successCount}
          icon={<LanguageOutlinedIcon />}
          route="/country-limit-details"
          active={false}
        />
        {/*   <LimitCard
            key={index}
            title={limit.title}
            breachCount={limit.breachCount}
            alertCount={limit.alertCount}
            successCount={limit.successCount}
            icon={<BorderOuterOutlinedIcon />}
            route={limit.route}
            active={false}
          />
          <LimitCard
            key={index}
            title={limit.title}
            breachCount={limit.breachCount}
            alertCount={limit.alertCount}
            successCount={limit.successCount}
            icon={<MediationIcon/>}
            route={limit.route}
            active={false}
          />
          <LimitCard
            key={index}
            title={limit.title}
            breachCount={limit.breachCount}
            alertCount={limit.alertCount}
            successCount={limit.successCount}
            icon={<BrokenImageOutlinedIcon />}
            route={limit.route}
            active={false}
          />
          <LimitCard
            key={index}
            title={limit.title}
            breachCount={limit.breachCount}
            alertCount={limit.alertCount}
            successCount={limit.successCount}
            icon={<Groups3OutlinedIcon />}
            route={limit.route}
            active={false}
          />
          <LimitCard
            key={index}
            title={limit.title}
            breachCount={limit.breachCount}
            alertCount={limit.alertCount}
            successCount={limit.successCount}
            icon={<CategoryIcon />}
            route={limit.route}
            active={false}
          /> */}
        <LimitCard
          key={7}
          title="Business Segment Limit"
          breachCount={listData.businessSegmentLimit.breachCount}
          alertCount={listData.businessSegmentLimit.alertCount}
          successCount={listData.businessSegmentLimit.successCount}
          icon={<SignalCellularAltIcon />}
          route="/business-segment-limit-details"
          active={false}
        />
      </Box>
      <LoadingIndicator />
    </Box>
  );
}
