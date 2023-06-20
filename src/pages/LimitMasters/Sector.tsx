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
  setHeader,
  setLimitNames,
  setLoading,
  resetAddLimitMaster,
} from "../../store";
import { EconomicGroupType, LimitNamesData, SectorType } from "./types";

const Sector = () => {
  const [sector, setSector] = React.useState<string>("");
  const [ecoGroup, setEcoGroup] = React.useState<string>("");
  const [sectors, setSectors] = React.useState<SectorType[]>([]);
  const [ecoGroups, setEcoGroups] = React.useState<EconomicGroupType[]>([]);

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
    if (name === "sector-select") {
      setSector(event.target.value as string);
    } else if (name === "eco-group-select") {
      setEcoGroup(event.target.value as string);
    }
  };

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Sector",
      subheader: "Limit Management - Limit Master - Sector",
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

    const ecoGroups: EconomicGroupType[] = [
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
  }, [dispatch]);

  return (
    <AddLimitCard title="Add Sector Limit" handleSubmit={handleSubmit}>
      <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="sector-label">Sector</InputLabel>
          <Select
            labelId="sector-label"
            id="sector-select"
            name="sector-select"
            value={sector}
            label="Sector"
            onChange={handleChange}
            sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
            required
          >
            {sectors.map((sector) => (
              <MenuItem key={sector.ClSecId} value={sector.ClSecName}>
                {sector.ClSecName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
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
              minWidth: "22rem",
              maxWidth: "22rem",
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
      </Box>
    </AddLimitCard>
  );
};

export default Sector;
