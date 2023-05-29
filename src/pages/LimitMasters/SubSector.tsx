import ClearIcon from "@mui/icons-material/Clear";
import { Box } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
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
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import * as dayjs from "dayjs";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { AddLimitCard } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader, setLoading } from "../../store";
import { EconomicGroup, LimitNamesData, SectorType } from "./types";

const Sector = () => {
  const [limitName, setLimitName] = React.useState<string>("");
  const [limitType, setLimitType] = React.useState<string>("");
  const [sector, setSector] = React.useState<string>("");
  const [ecoGroup, setEcoGroup] = React.useState<string>("");
  const [limitNames, setLimitNames] = React.useState<LimitNamesData[]>([]);
  const [sectors, setSectors] = React.useState<SectorType[]>([]);
  const [ecoGroups, setEcoGroups] = React.useState<EconomicGroup[]>([]);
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
    } else if (name === "sector-select") {
      setSector(event.target.value as string);
    } else if (name === "eco-group-select") {
      setEcoGroup(event.target.value as string);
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
      header: "Sub-Sector",
      subheader: "Limit Management - Limit Master - Sub-Sector",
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

    const ecoGroups: EconomicGroup[] = [
      { ClEcoGrpId: 1, ClEcoGrpName: "Agripac" },
      { ClEcoGrpId: 2, ClEcoGrpName: "Agropecuaria El Siglo" },
      { ClEcoGrpId: 3, ClEcoGrpName: "Agrovision corp" },
      { ClEcoGrpId: 4, ClEcoGrpName: "ASR Group" },
      { ClEcoGrpId: 5, ClEcoGrpName: "Conaprole" },
      { ClEcoGrpId: 6, ClEcoGrpName: "COPEVAL" },
    ];
    setEcoGroups(ecoGroups);

    const sectors: SectorType[] = [
      { ClSecId: 0, ClSecName: "All" },
      { ClSecId: 1, ClSecName: "Agribusiness" },
      { ClSecId: 2, ClSecName: "Financial Intermediaries" },
      { ClSecId: 3, ClSecName: "Energy" },
      { ClSecId: 4, ClSecName: "Transportation" },
      { ClSecId: 5, ClSecName: "Hard Commodities" },
      { ClSecId: 6, ClSecName: "Investment Fund" },
      { ClSecId: 7, ClSecName: "Industry" },
      { ClSecId: 8, ClSecName: "Real Estate, Tourism and Construction" },
      { ClSecId: 9, ClSecName: "Social" },
      { ClSecId: 10, ClSecName: "Services, Dist., Retail" },
    ];
    setSectors(sectors);
  }, []);

  return (
    <AddLimitCard title="Add Sub-Sector Limit" handleSubmit={handleSubmit}>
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
          <InputLabel id="sector-label">Sector</InputLabel>
          <Select
            labelId="sector-label"
            id="sector-select"
            name="sector-select"
            value={sector}
            label="Sector"
            onChange={handleChange}
            sx={{ minWidth: "18rem", maxWidth: "18rem", mr: 2 }}
            required
          >
            {sectors.map((sector) => (
              <MenuItem key={sector.ClSecId} value={sector.ClSecName}>
                {sector.ClSecName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Box sx={{ p: 2, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="eco-group-label">Economic Group</InputLabel>
          <Select
            labelId="eco-group-label"
            id="eco-group-select"
            name="eco-group-select"
            value={ecoGroup}
            label="Economic Group"
            onChange={handleChange}
            sx={{
              minWidth: "18rem",
              maxWidth: "18rem",
              mr: 2,
              "& .MuiSelect-iconOutlined": {
                display: ecoGroup ? "none" : "",
              },
            }}
            endAdornment={
              <IconButton
                sx={{ display: ecoGroup ? "" : "none" }}
                onClick={() => setEcoGroup("")}
              >
                <ClearIcon />
              </IconButton>
            }
          >
            {ecoGroups.map((ecoGroup) => (
              <MenuItem key={ecoGroup.ClEcoGrpId} value={ecoGroup.ClEcoGrpName}>
                {ecoGroup.ClEcoGrpName}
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
    </AddLimitCard>
  );
};

export default Sector;
