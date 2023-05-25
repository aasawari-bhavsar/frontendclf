import { Box, Button } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import * as dayjs from "dayjs";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { CardBody, LoadingIndicator } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import {
  addBusinessSegment,
  getDataMaster,
  getlimitTypes,
} from "../../services";
import { setHeader, setLoading } from "../../store";
import { businessSegments, limitNamesData } from "./types";

const BusinessSegment = () => {
  const [limitName, setLimitName] = React.useState<string>("");
  const [limitType, setLimitType] = React.useState<string>("");
  const [businessSegment, setBusinessSegment] = React.useState<string>("");
  const [limitNames, setLimitNames] = React.useState<limitNamesData[]>([]);
  const [businessSegments, setBusinessSegments] = React.useState<
    businessSegments[]
  >([]);
  const [startDate, setStartDate] = React.useState(dayjs());
  const [endDate, setEndDate] = React.useState(dayjs());
  const [endDateDisabled, setEndDateDisabled] = React.useState(true);
  const [baseLimit, setBaseLimit] = React.useState(true);
  const [tempLimit, setTempLimit] = React.useState(false);
  const [isActive, setIsActive] = React.useState(true);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  useDocumentTitle("Limit Masters");

  const navData = {
    selected: "limit-masters",
    header: "Business Segment",
    subheader: "Limit Management - Limit Master - Business Segment",
  };

  dispatch(setHeader(navData));

  const handleChange = (event: SelectChangeEvent) => {
    const name = event.target.name;
    if (name === "limit-name-select") {
      setLimitName(event.target.value as string);
    } else if (name === "limit-type-select") {
      setLimitType(event.target.value as string);
    } else if (name === "business-segment-select") {
      setBusinessSegment(event.target.value as string);
    }
  };

  const handleActiveChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsActive(event.target.value === "true");
  };

  const tempLimitChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTempLimit(event.target.checked);
    setBaseLimit(!event.target.checked);
    setEndDateDisabled(!event.target.checked);
  };

  const baseLimitChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setBaseLimit(event.target.checked);
    setTempLimit(!event.target.checked);
    setEndDateDisabled(event.target.checked);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(setLoading({ isLoading: true }));
    const data = new FormData(event.currentTarget);
    const payload = {
      limitTypeId: parseInt(limitName),
      limitTypeParameter: parseInt(limitType),
      limitValue: parseInt(data.get("limit-value") as string),
      businessSegment: parseInt(businessSegment),
      EffectiveFromDate: startDate.format("YYYY-MM-DD"),

      EffectiveTillDate: endDateDisabled
        ? null
        : (endDate.format("YYYY-MM-DD")),
      businessSegmentSpecificRule: null,
      userId: 1,
      isActive: isActive ? 1 : 0,
      isBaseLimit: baseLimit ? 1 : 0,
      isTempLimit: tempLimit ? 1 : 0,
    };
    console.log(JSON.stringify(payload))

    addBusinessSegment(payload).then((res) => {
      if (res.status === 200) {
        const actionCode = parseInt(res.data.result.statusCode)
        dispatch(setLoading({ isLoading: false }));
        if (actionCode===201){
          enqueueSnackbar("Rule Added Successfully !", { variant: "success" });
          navigate("/limit-masters");
        } else if (actionCode===406) {
          let msg = "Base Limit For ";
          const busSegObj = businessSegments.filter(seg => seg.clBusSegId === parseInt(businessSegment))
          msg += busSegObj[0].clBusSegName + " Does Not Exist !"
          enqueueSnackbar(msg, { variant: "warning" });
        } else {
          let msg = "";
          msg += baseLimit ? "Base Limit For " : "Temp Limit For "
          const busSegObj = businessSegments.filter(seg => seg.clBusSegId === parseInt(businessSegment))
          msg += busSegObj[0].clBusSegName + " Already Exists !"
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
    getlimitTypes(5).then((res) => setLimitNames(res.data));
    getDataMaster("segments")
      .then((res) => {
        setBusinessSegments(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
  }, [dispatch]);

  return (
    <CardBody withHeader={false}>
      <Typography
        variant="subtitle1"
        component="div"
        sx={{ flexGrow: 1, p: 2, fontWeight: "bold" }}
      >
        Add Business Segment Limit Master
      </Typography>
      <Divider />
      <Box component="form" onSubmit={handleSubmit}>
        <Box sx={{ p: 2 }}>
          <Box sx={{ p: 2, flexDirection: "row", mb: 2 }}>
            <FormControl>
              <InputLabel id="limit-name-label">Limit Name</InputLabel>
              <Select
                labelId="limit-name-label"
                id="limit-name-select"
                name="limit-name-select"
                value={limitName}
                label="Limit Name"
                onChange={handleChange}
                sx={{ minWidth: "18rem", maxWidth: "18rem", mr: 2 }}
                required
              >
                {limitNames.map((limitName) => (
                  <MenuItem
                    key={limitName.ClLimitId}
                    value={limitName.ClLimitId}
                  >
                    {limitName.ClLimitName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl>
              <InputLabel id="limit-type-label">
                Limit Type Parameter
              </InputLabel>
              <Select
                labelId="limit-type-label"
                id="limit-type-select"
                name="limit-type-select"
                value={limitType}
                label="Limit Type Parameter"
                onChange={handleChange}
                sx={{ minWidth: "13rem", maxWidth: "13rem", mr: 2 }}
                required
              >
                <MenuItem value="0">Absolute</MenuItem>
                <MenuItem value="1">Percentage</MenuItem>
              </Select>
            </FormControl>
            <TextField
              id="limit-value"
              sx={{ mr: 2 }}
              label="Limit Value"
              variant="outlined"
              name="limit-value"
              required
            />
            <FormControl>
              <InputLabel id="business-segment-label">
                Business Segment
              </InputLabel>
              <Select
                labelId="business-segment-label"
                id="business-segment-select"
                name="business-segment-select"
                value={businessSegment}
                label="Business Segment"
                onChange={handleChange}
                sx={{ minWidth: "15rem", maxWidth: "15rem", mr: 2 }}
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
          <Box sx={{ p: 2, flexDirection: "row" }}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Effective Start Date"
                defaultValue={dayjs()}
                sx={{ mr: 2 }}
                disablePast
                value={startDate}
                onChange={(value) => setStartDate(dayjs(value))}
              />
              <DatePicker
                label="Effective End Date"
                defaultValue={dayjs()}
                sx={{ mr: 2 }}
                disabled={endDateDisabled}
                disablePast
                onChange={(value) => setEndDate(dayjs(value))}
                value={endDate}
                minDate={startDate}
              />
            </LocalizationProvider>
            <FormControl>
              <FormLabel id="active-radio-label">Active Flag</FormLabel>
              <RadioGroup
                row
                aria-labelledby="active-radio-label"
                name="active-radio"
                defaultValue={true}
                value={isActive}
                onChange={handleActiveChange}
              >
                <FormControlLabel
                  value={true}
                  control={<Radio />}
                  label="Yes"
                />
                <FormControlLabel
                  value={false}
                  control={<Radio />}
                  label="No"
                />
              </RadioGroup>
            </FormControl>
          </Box>
          <Box sx={{ p: 2, flexDirection: "row" }}>
            <FormControl>
              <RadioGroup row name="base-temp-radio">
                <FormControlLabel
                  value="base"
                  control={
                    <Checkbox checked={baseLimit} onChange={baseLimitChange} />
                  }
                  label="Base Limit"
                />
                <FormControlLabel
                  value="temp"
                  control={
                    <Checkbox checked={tempLimit} onChange={tempLimitChange} />
                  }
                  label="Temp Limit"
                />
              </RadioGroup>
            </FormControl>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ p: 2, display: "flex", justifyContent: "flex-end" }}>
          <Box sx={{ mr: 2 }}>
            <Button
              variant="outlined"
              onClick={() => {
                navigate("/limit-masters");
              }}
            >
              Cancel
            </Button>
            <Button variant="contained" sx={{ ml: 2 }} type="submit">
              Add
            </Button>
          </Box>
        </Box>
      </Box>
      <LoadingIndicator />
    </CardBody>
  );
};

export default BusinessSegment;
