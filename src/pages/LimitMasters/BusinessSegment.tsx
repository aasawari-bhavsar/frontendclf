import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { AddLimitCard } from "../../components";
import { useAppDispatch, useAppSelector, useDocumentTitle } from "../../hooks";
import {
  addBusinessSegment,
  getDataMaster,
  getlimitTypes,
} from "../../services";
import {
  setHeader,
  setLimitNames,
  setLoading,
  resetAddLimitMaster,
} from "../../store";
import { BusinessSegments } from "./types";
import dayjs from "dayjs";

const BusinessSegment = () => {
  const [businessSegment, setBusinessSegment] = React.useState<string>("");
  const [businessSegments, setBusinessSegments] = React.useState<
    BusinessSegments[]
  >([]);

  const {
    limitName,
    endDateDisabled,
    limitType,
    startDate,
    isActive,
    endDate,
    baseLimit,
    limitValue,
  } = useAppSelector((state) => state.limitMaster);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  useDocumentTitle("Limit Masters");

  const handleChange = (event: SelectChangeEvent) => {
    const name = event.target.name;
    if (name === "business-segment-select") {
      setBusinessSegment(event.target.value as string);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(setLoading({ isLoading: true }));
    const payload = {
      limitTypeId: parseInt(limitName),
      limitTypeParameter: parseInt(limitType),
      limitValue: parseInt(limitValue),
      businessSegment: parseInt(businessSegment),
      EffectiveFromDate: dayjs(startDate).format("YYYY-MM-DD"),

      EffectiveTillDate: endDateDisabled
        ? null
        : dayjs(endDate).format("YYYY-MM-DD"),
      businessSegmentSpecificRule: null,
      userId: 1,
      isActive: isActive ? 1 : 0,
      isBaseLimit: baseLimit ? 1 : 0,
      isTempLimit: !baseLimit ? 1 : 0,
    };

    addBusinessSegment(payload).then((res) => {
      if (res.status === 200) {
        const actionCode = parseInt(res.data.result.statusCode);
        dispatch(setLoading({ isLoading: false }));
        if (actionCode === 201) {
          enqueueSnackbar("Rule Added Successfully !", { variant: "success" });
          navigate("/limit-masters");
          dispatch(resetAddLimitMaster());
        } else if (actionCode === 406) {
          let msg = "Permanent Limit For ";
          const busSegObj = businessSegments.filter(
            (seg) => seg.clBusSegId === parseInt(businessSegment)
          );
          msg += busSegObj[0].clBusSegName + " Does Not Exist !";
          enqueueSnackbar(msg, { variant: "warning" });
        } else {
          let msg = "";
          msg += baseLimit ? "Permanent Limit For " : "Temp Limit For ";
          const busSegObj = businessSegments.filter(
            (seg) => seg.clBusSegId === parseInt(businessSegment)
          );
          msg += busSegObj[0].clBusSegName + " Already Exists !";
          enqueueSnackbar(msg, { variant: "warning" });
        }
      } else {
        console.log("error");
        dispatch(setLoading({ isLoading: false }));
        enqueueSnackbar("Error Adding Limit !", { variant: "error" });
      }
    });
  };

  React.useEffect(() => {
    dispatch(setLoading({ isLoading: true }));
    getlimitTypes(5).then((res) =>
      dispatch(setLimitNames({ limitNames: res.data }))
    );
    getDataMaster("segments")
      .then((res) => {
        setBusinessSegments(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
  }, [dispatch]);

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Business Segment",
      subheader: "Limit Management - Limit Master - Business Segment",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <AddLimitCard
      title="Add Business Segment Limit"
      handleSubmit={handleSubmit}
    >
      <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="business-segment-label">Business Segment</InputLabel>
          <Select
            labelId="business-segment-label"
            id="business-segment-select"
            name="business-segment-select"
            value={businessSegment}
            label="Business Segment"
            onChange={handleChange}
            sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
            required
          >
            {businessSegments.map((businessSegment) => (
              <MenuItem
                key={businessSegment.clBusSegId}
                value={businessSegment.clBusSegId}
              >
                {businessSegment.clBusSegName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </AddLimitCard>
  );
};

export default BusinessSegment;
