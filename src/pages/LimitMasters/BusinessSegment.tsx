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
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { CardBody } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader } from "../../store";

const BusinessSegment = () => {
  const [limitName, setLimitName] = React.useState("");
  const [limitType, setLimitType] = React.useState("");
  const [businessSegment, setBusinessSegment] = React.useState("");
  const [endDateDisabled, setEndDateDisabled] = React.useState(true);
  const [baseLimit, setBaseLimit] = React.useState(true);
  const [tempLimit, setTempLimit] = React.useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useDocumentTitle("Limit Masters");

  const navData = {
    selected: "limit-masters",
    header: "Business Segment",
    subheader: "Limit Management - Limit Master - Business Segment",
  };

  const limitNames = [{ id: "23", name: "5.5.1 Business Segment Limit" }];

  const businessSegments = [
    { id: "1", name: "Corporates" },
    { id: "2", name: "Financial Institutes" },
    { id: "3", name: "Infrastructure and Energy" },
  ];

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
            >
              {limitNames.map((limitName) => (
                <MenuItem key={limitName.id} value={limitName.id}>
                  {limitName.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl>
            <InputLabel id="limit-type-label">Limit Type Parameter</InputLabel>
            <Select
              labelId="limit-type-label"
              id="limit-type-select"
              name="limit-type-select"
              value={limitType}
              label="Limit Type Parameter"
              onChange={handleChange}
              sx={{ minWidth: "13rem", maxWidth: "13rem", mr: 2 }}
            >
              <MenuItem value="ABS">Absolute</MenuItem>
              <MenuItem value="PER">Percentage</MenuItem>
            </Select>
          </FormControl>
          <TextField
            id="limit-value"
            sx={{ mr: 2 }}
            label="Limit Value"
            variant="outlined"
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
            >
              {businessSegments.map((businessSegment) => (
                <MenuItem key={businessSegment.id} value={businessSegment.id}>
                  {businessSegment.name}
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
            />
            <DatePicker
              label="Effective End Date"
              defaultValue={dayjs()}
              sx={{ mr: 2 }}
              disabled={endDateDisabled}
            />
          </LocalizationProvider>
          <FormControl>
            <FormLabel id="active-radio-label">Active Flag</FormLabel>
            <RadioGroup
              row
              aria-labelledby="active-radio-label"
              name="active-radio"
              defaultValue={true}
            >
              <FormControlLabel value={true} control={<Radio />} label="Yes" />
              <FormControlLabel value={false} control={<Radio />} label="No" />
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
          <Button
            variant="contained"
            sx={{ ml: 2 }}
            onClick={() => {
              navigate("/limit-masters");
            }}
          >
            Add
          </Button>
        </Box>
      </Box>
    </CardBody>
  );
};

export default BusinessSegment;
