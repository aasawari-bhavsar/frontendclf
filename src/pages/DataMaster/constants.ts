import { GridColDef } from "@mui/x-data-grid";

export const countriesColumns: GridColDef[] = [
  { field: "clCountryName", headerName: "Country Name", width: 225 },
  { field: "clCountryIsoCode", headerName: "ISO Code", width: 100 },
  { field: "clCountryFCRating", headerName: "FC Rating", width: 100 },
  { field: "clCountryLCRating", headerName: "LC Rating", width: 100 },
  { field: "clSIRatingType", headerName: "SI Rating Type", width: 175 },
  {
    field: "clTransOrgRatingType",
    headerName: "Trans Org Rating Type",
    width: 175,
  },
];

export const clientColumns: GridColDef[] = [
  { field: "clClientName", headerName: "Client Name", width: 225 },
  { field: "clRating", headerName: "Rating", width: 80 },
  { field: "clEcoGrp", headerName: "Economic Group", width: 125 },
  { field: "clSec", headerName: "Sector Name", width: 125 },
  { field: "clSubSec", headerName: "Sub Sector Name", width: 150 },
  { field: "clCountry", headerName: "Country", width: 125 },
];

export const productColumns: GridColDef[] = [
  { field: "clProdName", headerName: "Product Name", width: 225 },
  { field: "clProdType", headerName: "Product Type", width: 175 },
  { field: "clProdCode", headerName: "Product Code", width: 175 },
  { field: "clProdCategory", headerName: "Product Category", width: 175 },
];
