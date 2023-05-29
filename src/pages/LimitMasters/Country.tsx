import ClearIcon from "@mui/icons-material/Clear";
import { Box, Button } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import IconButton from "@mui/material/IconButton";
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
import { setHeader, setLoading } from "../../store";
import { Countries, LimitNamesData, SIRating } from "./types";

const Country = () => {
  const [limitName, setLimitName] = React.useState<string>("");
  const [limitType, setLimitType] = React.useState<string>("");
  const [country, setCountry] = React.useState<string>("");
  const [siRating, setSiRating] = React.useState<string>("");
  const [limitNames, setLimitNames] = React.useState<LimitNamesData[]>([]);
  const [countries, setCountries] = React.useState<Countries[]>([]);
  const [siRatings, setSiRatings] = React.useState<SIRating[]>([]);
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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(setLoading({ isLoading: true }));

    dispatch(setLoading({ isLoading: false }));
    enqueueSnackbar("Rule Added Successfully !", { variant: "success" });
    navigate("/limit-masters");
  };

  const handleChange = (event: SelectChangeEvent) => {
    const name = event.target.name;
    if (name === "limit-name-select") {
      setLimitName(event.target.value as string);
    } else if (name === "limit-type-select") {
      setLimitType(event.target.value as string);
    } else if (name === "country-select") {
      setCountry(event.target.value as string);
    } else if (name === "si-rating-select") {
      setSiRating(event.target.value as string);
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

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Country",
      subheader: "Limit Management - Limit Master - Country",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  React.useEffect(() => {
    const limitNames: LimitNamesData[] = [
      { ClLimitId: 1, ClLimitName: "5.1.1 EC Country Limit" },
      { ClLimitId: 2, ClLimitName: "5.1.2 Long-term Risk Country Limit" },
      { ClLimitId: 3, ClLimitName: "5.1.3 Nominal Country Limit" },
      { ClLimitId: 4, ClLimitName: "5.1.4 EC Sector Limit" },
      { ClLimitId: 5, ClLimitName: "5.1.5 EC Sub-Sector Limit" },
      { ClLimitId: 6, ClLimitName: "5.1.6 Country/Sector EC Limit" },
    ];
    setLimitNames(limitNames);

    const siratings: SIRating[] = [
      { ClSIRatingTypeId: 1, ClSIRatingTypeName: "Low rated S&I countries" },
      {
        ClSIRatingTypeId: 2,
        ClSIRatingTypeName: "Non low rated S&I countries",
      },
      { ClSIRatingTypeId: 3, ClSIRatingTypeName: "Others" },
    ];
    setSiRatings(siratings);

    const countries: Countries[] = [
      { clCountryId: 0, clCountryName: "All" },
      { clCountryId: 1, clCountryName: "Brazil" },
      { clCountryId: 2, clCountryName: "Argentina" },
      { clCountryId: 3, clCountryName: "Colombia" },
      { clCountryId: 4, clCountryName: "Mexico" },
      { clCountryId: 5, clCountryName: "Albania" },
      { clCountryId: 6, clCountryName: "Australia" },
      { clCountryId: 7, clCountryName: "Austria" },
      { clCountryId: 8, clCountryName: "Azerbaijan" },
      { clCountryId: 9, clCountryName: "Bahamas" },
      { clCountryId: 10, clCountryName: "Bahrain" },
    ];
    setCountries(countries);
  }, []);

  return (
    <CardBody withHeader={false}>
      <Typography
        variant="subtitle1"
        component="div"
        sx={{ flexGrow: 1, p: 2, fontWeight: "bold" }}
      >
        Add Country Limit
      </Typography>
      <Divider />
      <Box component="form" onSubmit={handleSubmit}>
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
                <MenuItem key={limitName.ClLimitId} value={limitName.ClLimitId}>
                  {limitName.ClLimitName}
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
            <InputLabel id="country-label">Country</InputLabel>
            <Select
              labelId="country-label"
              id="country-select"
              name="country-select"
              value={country}
              label="Country"
              onChange={handleChange}
              sx={{ minWidth: "15rem", maxWidth: "15rem", mr: 2 }}
              required
            >
              {countries.map((country) => (
                <MenuItem
                  key={country.clCountryId}
                  value={country.clCountryName}
                >
                  {country.clCountryName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        <Box sx={{ p: 2, flexDirection: "row" }}>
          <FormControl>
            <InputLabel id="si-rating-label">SI Rating</InputLabel>
            <Select
              labelId="si-rating-label"
              id="si-rating-select"
              name="si-rating-select"
              value={siRating}
              label="SI Rating"
              onChange={handleChange}
              sx={{
                minWidth: "18rem",
                maxWidth: "18rem",
                mr: 2,
                "& .MuiSelect-iconOutlined": {
                  display: siRating ? "none" : "",
                },
              }}
              endAdornment={
                <IconButton
                  sx={{ display: siRating ? "" : "none" }}
                  onClick={() => setSiRating("")}
                >
                  <ClearIcon />
                </IconButton>
              }
            >
              {siRatings.map((siRating) => (
                <MenuItem
                  key={siRating.ClSIRatingTypeId}
                  value={siRating.ClSIRatingTypeId}
                >
                  {siRating.ClSIRatingTypeName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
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

export default Country;
