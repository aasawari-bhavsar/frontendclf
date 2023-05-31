import { Box } from "@mui/material";
import FormControl from "@mui/material/FormControl";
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
import { EconomicGroupType, LimitNamesData } from "./types";

const EconomicGroup = () => {
  const [ecoGroup, setEcoGroup] = React.useState<string>("");
  const [ecoGroups, setEcoGroups] = React.useState<EconomicGroupType[]>([]);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  useDocumentTitle("Limit Masters");

  const handleChange = (event: SelectChangeEvent) => {
    const name = event.target.name;
    if (name === "eco-group-select") {
      setEcoGroup(event.target.value as string);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(setLoading({ isLoading: true }));

    dispatch(setLoading({ isLoading: false }));
    enqueueSnackbar("Rule Added Successfully !", { variant: "success" });
    navigate("/limit-masters");
    dispatch(resetAddLimitMaster());
  };

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Economic Group",
      subheader: "Limit Management - Limit Master - Economic Group",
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
  }, [dispatch]);

  return (
    <AddLimitCard title="Add Economic Group Limit" handleSubmit={handleSubmit}>
      <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="eco-group-label">Economic Group</InputLabel>
          <Select
            labelId="eco-group-label"
            id="eco-group-select"
            name="eco-group-select"
            value={ecoGroup}
            label="Economic Group"
            onChange={handleChange}
            sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
            required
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

export default EconomicGroup;
