import ClearIcon from "@mui/icons-material/Clear";
import { Box } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import dayjs from "dayjs";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { AddLimitCard } from "../../components";
import { useAppDispatch, useAppSelector, useDocumentTitle } from "../../hooks";
import {
  addLimitMaster,
  getDataMaster,
  getSiRatings,
  getlimitTypes,
} from "../../services";
import {
  resetAddLimitMaster,
  setHeader,
  setLimitNames,
  setLoading,
} from "../../store";
import { Countries, SIRating } from "./types";

const Country = () => {
  const [siRating, setSiRating] = React.useState<string>("");
  const [countries, setCountries] = React.useState<Countries[]>([]);
  const [country, setCountry] = React.useState<Countries | null>(countries[0]);
  const [siRatings, setSiRatings] = React.useState<SIRating[]>([]);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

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

  useDocumentTitle("Limit Masters");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(setLoading({ isLoading: true }));
    const payload = {
      limitTypeId: parseInt(limitName),
      limitTypeParameter: parseInt(limitType),
      limitValue: parseInt(limitValue),
      siRatingTypeId: parseInt(siRating),
      dataMasterId: country?.id,
      EffectiveFromDate: dayjs(startDate).format("YYYY-MM-DD"),

      EffectiveTillDate: endDateDisabled
        ? null
        : dayjs(endDate).format("YYYY-MM-DD"),
      limitSpecificRule: null,
      userId: 1,
      isActive: isActive ? 1 : 0,
      isBaseLimit: baseLimit ? 1 : 0,
      isTempLimit: !baseLimit ? 1 : 0,
    };

    addLimitMaster("countryLimit", payload).then((res) => {
      if (res.status === 200) {
        const actionCode = parseInt(res.data.statusCode);
        dispatch(setLoading({ isLoading: false }));
        if (actionCode === 201) {
          enqueueSnackbar("Rule Added Successfully !", { variant: "success" });
          navigate("/limit-masters");
          dispatch(resetAddLimitMaster());
        } else if (actionCode === 406) {
          let msg = "Permanent Limit For ";
          msg += country
            ? country.name
            : "All Countries " + " Does Not Exist !";
          enqueueSnackbar(msg, { variant: "warning" });
        } else if (actionCode === 409) {
          let msg = "";
          msg += baseLimit ? "Permanent Limit For " : "Temp Limit For ";
          msg += country
            ? country.name
            : "All Countries " + " Already Exists !";
          enqueueSnackbar(msg, { variant: "warning" });
        } else {
          dispatch(setLoading({ isLoading: false }));
          enqueueSnackbar("Error Adding Limit !", { variant: "error" });
        }
      } else {
        dispatch(setLoading({ isLoading: false }));
        enqueueSnackbar("Error Adding Limit !", { variant: "error" });
      }
    });
  };

  const handleChange = (event: SelectChangeEvent) => {
    const name = event.target.name;
    if (name === "si-rating-select") {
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
          <Autocomplete
            id="country-select"
            options={countries}
            onChange={(
              event: React.SyntheticEvent,
              newValue: Countries | null
            ) => {
              event.preventDefault();
              setCountry(newValue);
            }}
            sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
            getOptionLabel={(option) => option.name}
            renderInput={(params) => <TextField {...params} label="Country" />}
          />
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
