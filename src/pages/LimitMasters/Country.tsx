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
import { Countries, SIRating } from "./types";
import { getlimitTypes, getDataMaster, getSiRatings } from "../../services";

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
    dispatch(setLoading({ isLoading: true }));
    getlimitTypes(1).then((res) =>
      dispatch(setLimitNames({ limitNames: res.data }))
    );
    getDataMaster("countries")
      .then((res) => {
        setCountries(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
    getSiRatings()
      .then((res) => {
        setSiRatings(res.data);
        dispatch(setLoading({ isLoading: false }));
      })
      .catch((err) => {
        console.log(err);
      });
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
              "& .MuiSelect-iconOutlined": {
                display: country ? "none" : "",
              },
            }}
            endAdornment={
              <IconButton
                sx={{ display: country ? "" : "none" }}
                onClick={() => setCountry("")}
              >
                <ClearIcon />
              </IconButton>
            }
          >
            {countries.map((country) => (
              <MenuItem key={country.id} value={country.name}>
                {country.name}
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
                key={siRating.clSIRatingTypeId}
                value={siRating.clSIRatingTypeId}
              >
                {siRating.clSIRatingTypeName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </AddLimitCard>
  );
};

export default Country;
