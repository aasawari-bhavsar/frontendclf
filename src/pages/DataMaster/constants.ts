import { GridColDef, GridValueGetterParams } from "@mui/x-data-grid";

export const countriesColumns: GridColDef[] = [
  { field: "name", headerName: "Country Name", width: 225 },
  { field: "code", headerName: "ISO Code", width: 100 },
  { field: "clCountryFCRating", headerName: "FC Rating", width: 100 },
  { field: "clCountryLCRating", headerName: "LC Rating", width: 100 },
  {
    field: "clSIRatingType",
    headerName: "SI Rating Type",
    width: 215,
    valueGetter: (params: GridValueGetterParams) =>
      params.row.clSIRatingType.clSIRatingTypeName,
  },
  {
    field: "clTransOrgRatingType",
    headerName: "Trans Org Rating Type",
    width: 175,
    valueGetter: (params: GridValueGetterParams) =>
      params.row.clTransOrgRatingType.clTransOrgRatingTypeName,
  },
];

export const clientColumns: GridColDef[] = [
  { field: "name", headerName: "Client Name", width: 250 },
  { field: "clRating", headerName: "Rating", width: 100 },
  {
    field: "clEcoGroup",
    headerName: "Economic Group",
    width: 200,
    valueGetter: (params: GridValueGetterParams) => params.row.clEcoGroup.name,
  },
  {
    field: "clSector",
    headerName: "Sector Name",
    width: 175,
    valueGetter: (params: GridValueGetterParams) => params.row.clSector.name,
  },
  {
    field: "clSubSector",
    headerName: "Sub Sector Name",
    width: 175,
    valueGetter: (params: GridValueGetterParams) =>
      params.row.clSubSector.clSubSecName,
  },
  {
    field: "clCountry",
    headerName: "Country",
    width: 150,
    valueGetter: (params: GridValueGetterParams) => params.row.clCountry.name,
  },
];

export const productColumns: GridColDef[] = [
  { field: "name", headerName: "Product Name", width: 225 },
  {
    field: "clProductType",
    headerName: "Product Type",
    width: 175,
    valueGetter: (params: GridValueGetterParams) =>
      params.row.clProductType.clProdTypeName,
  },
  { field: "code", headerName: "Product Code", width: 175 },
  { field: "clProdCategory", headerName: "Product Category", width: 175 },
];

export const sectorColumns: GridColDef[] = [
  { field: "name", headerName: "Sector Name", width: 300 },
  { field: "code", headerName: "Sector Code", width: 200 },
  {
    field: "clEcoGrpType",
    headerName: "Economic Group Type",
    width: 275,
    valueGetter: (params: GridValueGetterParams) =>
      params.row.clEcoGrpType.clEcoGrpTypeName,
  },
];
