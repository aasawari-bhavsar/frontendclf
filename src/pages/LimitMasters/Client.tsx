import { Box } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import TextField from "@mui/material/TextField";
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
import {
  ClientType,
  ESGCatType,
  EconomicGroupType,
  LimitNamesData,
} from "./types";

const Client = () => {
  const [client, setClient] = React.useState<string>("");
  const [rating, setRating] = React.useState<string>("");
  const [ecoGroup, setEcoGroup] = React.useState<string>("");
  const [esgCat, setEsgCat] = React.useState<string>("");
  const [clients, setClients] = React.useState<ClientType[]>([]);
  const [ecoGroups, setEcoGroups] = React.useState<EconomicGroupType[]>([]);
  const [esgCats, setEsgCats] = React.useState<ESGCatType[]>([]);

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
    if (name === "client-select") {
      const client = clients.filter(
        (client) => client.ClClientName === event.target.value
      )[0];
      setRating(client.ClRating);
      setClient(event.target.value as string);
    } else if (name === "eco-group-type-select") {
      setEcoGroup(event.target.value as string);
    } else if (name === "esg-cat-select") {
      setEsgCat(event.target.value as string);
    }
  };

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Client",
      subheader: "Limit Management - Limit Master - Client",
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
    const esgCat: ESGCatType[] = [
      { ClEsgCatId: 1, ClEsgCatName: "High Risk" },
      { ClEsgCatId: 2, ClEsgCatName: "Low Risk" },
      { ClEsgCatId: 3, ClEsgCatName: "No Risk" },
    ];
    setEsgCats(esgCat);
    const client: ClientType[] = [
      { ClClientId: 1, ClClientName: "AMERICAN TEXTIL S.A", ClRating: "B-" },
      { ClClientId: 2, ClClientName: "AUTOPISTA URBANAS S.A.", ClRating: "A+" },
      {
        ClClientId: 3,
        ClClientName: "BANCO DE AMERICA CENTRAL S.A.",
        ClRating: "C",
      },
      {
        ClClientId: 4,
        ClClientName: "Houston Casualty Co. (HCCo)",
        ClRating: "Impaired",
      },
      {
        ClClientId: 5,
        ClClientName: "Liberty Mutual Insurance Europe SE",
        ClRating: "A",
      },
      {
        ClClientId: 6,
        ClClientName: "Banco de la Produccion S.A. Produbanco",
        ClRating: "B",
      },
    ];
    setClients(client);
  }, [dispatch]);

  return (
    <AddLimitCard title="Add Client Limit" handleSubmit={handleSubmit}>
      <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="client-label">Client</InputLabel>
          <Select
            labelId="client-label"
            id="client-select"
            name="client-select"
            value={client}
            label="Client"
            onChange={handleChange}
            sx={{
              minWidth: "20rem",
              maxWidth: "20rem",
              mr: 1,
            }}
          >
            {clients.map((client) => (
              <MenuItem key={client.ClClientId} value={client.ClClientName}>
                {client.ClClientName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          id="rating-value"
          sx={{ mr: 2, minWidth: "14rem" }}
          label="Rating"
          variant="outlined"
          name="rating-value"
          onChange={() => null}
          value={rating}
        />
        <FormControl>
          <InputLabel id="eco-group-type-label">Economic Group</InputLabel>
          <Select
            labelId="eco-group-type-label"
            id="eco-group-type-select"
            name="eco-group-type-select"
            value={ecoGroup}
            label="Economic Group"
            onChange={handleChange}
            sx={{ minWidth: "16rem", maxWidth: "16rem", mr: 1 }}
            required
          >
            {ecoGroups.map((ecoGroup) => (
              <MenuItem key={ecoGroup.ClEcoGrpId} value={ecoGroup.ClEcoGrpName}>
                {ecoGroup.ClEcoGrpName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel id="esg-cat-label">ESG Category</InputLabel>
          <Select
            labelId="esg-cat-label"
            id="esg-cat-select"
            name="esg-cat-select"
            value={esgCat}
            label="ESG Category"
            onChange={handleChange}
            sx={{
              minWidth: "16rem",
              maxWidth: "16rem",
              mr: 1,
            }}
          >
            {esgCats.map((esgCat) => (
              <MenuItem key={esgCat.ClEsgCatId} value={esgCat.ClEsgCatName}>
                {esgCat.ClEsgCatName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </AddLimitCard>
  );
};

export default Client;
