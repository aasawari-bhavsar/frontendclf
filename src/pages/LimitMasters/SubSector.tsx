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
import { LimitNamesData, SubSectorType } from "./types";

const SubSector = () => {
  const [subsector, setSubsector] = React.useState<string>("");
  const [subsectors, setSubsectors] = React.useState<SubSectorType[]>([]);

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
    if (name === "subsector-select") {
      setSubsector(event.target.value as string);
    }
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
      { clLimitId: 1, clLimitName: "5.1.1 EC Country Limit" },
      { clLimitId: 2, clLimitName: "5.1.2 Long-term Risk Country Limit" },
      { clLimitId: 3, clLimitName: "5.1.3 Nominal Country Limit" },
      { clLimitId: 4, clLimitName: "5.1.4 EC Sector Limit" },
      { clLimitId: 5, clLimitName: "5.1.5 EC Sub-Sector Limit" },
      { clLimitId: 6, clLimitName: "5.1.6 Country/Sector EC Limit" },
    ];
    dispatch(setLimitNames({ limitNames: limitNames }));

    const subsectors: SubSectorType[] = [
      { ClSubSecId: 0, ClSubSecName: "All" },
      { ClSubSecId: 1, ClSubSecName: "Bank" },
      { ClSubSecId: 2, ClSubSecName: "Environmental Infrastructure" },
      { ClSubSecId: 3, ClSubSecName: "Real Estate" },
      { ClSubSecId: 4, ClSubSecName: "Agribusiness" },
      { ClSubSecId: 5, ClSubSecName: "Sugar and Alcohol" },
      { ClSubSecId: 6, ClSubSecName: "Wind" },
      { ClSubSecId: 7, ClSubSecName: "Solar" },
      { ClSubSecId: 8, ClSubSecName: "Hydro" },
      { ClSubSecId: 9, ClSubSecName: "Thermo/Gas" },
      { ClSubSecId: 10, ClSubSecName: "Thermo/Biomass" },
    ];
    setSubsectors(subsectors);
  }, [dispatch]);

  return (
    <AddLimitCard title="Add Sub-Sector Limit" handleSubmit={handleSubmit}>
      <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="subsector-label">Sub-Sector</InputLabel>
          <Select
            labelId="subsector-label"
            id="subsector-select"
            name="subsector-select"
            value={subsector}
            label="Sub-Sector"
            onChange={handleChange}
            sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
            required
          >
            {subsectors.map((subsector) => (
              <MenuItem
                key={subsector.ClSubSecId}
                value={subsector.ClSubSecName}
              >
                {subsector.ClSubSecName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </AddLimitCard>
  );
};

export default SubSector;
