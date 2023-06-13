import ClearIcon from "@mui/icons-material/Clear";
import { Box } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { AddLimitCard } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import {
  resetAddLimitMaster,
  setHeader,
  setLimitNames,
  setLoading,
} from "../../store";
import { Countries, LimitNamesData, SIRating } from "./types";

const Country = () => {
  const [country, setCountry] = React.useState<string>("");
  const [siRating, setSiRating] = React.useState<string>("");
  const [countries, setCountries] = React.useState<Countries[]>([]);
  const [siRatings, setSiRatings] = React.useState<SIRating[]>([]);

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
    dispatch(resetAddLimitMaster());
  };

  const handleChange = (event: SelectChangeEvent) => {
    const name = event.target.name;
    if (name === "country-select") {
      setCountry(event.target.value as string);
    } else if (name === "si-rating-select") {
      setSiRating(event.target.value as string);
    }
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
      { clLimitId: 1, clLimitName: "5.1.1 EC Country Limit" },
      { clLimitId: 2, clLimitName: "5.1.2 Long-term Risk Country Limit" },
      { clLimitId: 3, clLimitName: "5.1.3 Nominal Country Limit" },
      { clLimitId: 4, clLimitName: "5.1.4 EC Sector Limit" },
      { clLimitId: 5, clLimitName: "5.1.5 EC Sub-Sector Limit" },
      { clLimitId: 6, clLimitName: "5.1.6 Country/Sector EC Limit" },
    ];
    dispatch(setLimitNames({ limitNames: limitNames }));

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
  }, [dispatch]);

  return (
    <AddLimitCard title="Add Country Limit" handleSubmit={handleSubmit}>
      <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="country-label">Country</InputLabel>
          <Select
            labelId="country-label"
            id="country-select"
            name="country-select"
            value={country}
            label="Country"
            onChange={handleChange}
            sx={{
              minWidth: "22rem",
              maxWidth: "22rem",
              mr: 2,
            }}
            required
          >
            {countries.map((country) => (
              <MenuItem key={country.clCountryId} value={country.clCountryName}>
                {country.clCountryName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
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
              minWidth: "22rem",
              maxWidth: "2rem",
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
      </Box>
    </AddLimitCard>
  );
};

export default Country;
