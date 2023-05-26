import { Box, Button } from "@mui/material";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { CardBody, LoadingIndicator } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader, setLoading } from "../../store";
import { LimitNamesData, Countries } from "./types";

const Country = () => {
  const [limitName, setLimitName] = React.useState<string>("");
  const [limitType, setLimitType] = React.useState<string>("");
  const [country, setCountry] = React.useState<string>("");
  const [limitNames, setLimitNames] = React.useState<LimitNamesData[]>([]);
  const [countries, setCountries] = React.useState<Countries[]>([]);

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

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Country",
      subheader: "Limit Management - Limit Master - Country",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <CardBody withHeader={false}>
      <Typography
        variant="subtitle1"
        component="div"
        sx={{ flexGrow: 1, p: 2, fontWeight: "bold" }}
      >
        Add Country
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
              // onChange={handleChange}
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
              // onChange={handleChange}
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
            <InputLabel id="country-label">Coountry</InputLabel>
            <Select
              labelId="country-label"
              id="country-select"
              name="country-select"
              value={country}
              label="Country"
              // onChange={handleChange}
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
