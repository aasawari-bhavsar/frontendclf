import { Box } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import dayjs from "dayjs";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { AddLimitCard } from "../../components";
import { useAppDispatch, useAppSelector, useDocumentTitle } from "../../hooks";
import { addLimitMaster, getDataMaster, getlimitTypes } from "../../services";
import {
  resetAddLimitMaster,
  setHeader,
  setLimitNames,
  setLoading,
} from "../../store";
import { Countries } from "./types";

const Country = () => {
  const [countries, setCountries] = React.useState<Countries[]>([]);
  const [country, setCountry] = React.useState<Countries | null>(countries[0]);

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
      siRatingTypeId: null,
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
      </Box>
    </AddLimitCard>
  );
};

export default Country;
