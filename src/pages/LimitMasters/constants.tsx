import { GridColDef, GridValueGetterParams } from "@mui/x-data-grid";
import { convertToMillion } from "../../utils";

export const businessSegmentColumns: GridColDef[] = [
  { field: "limitName", headerName: "Limit Name", width: 215 },
  {
    field: "limitTypeParameter",
    headerName: "Limit Type",
    valueGetter: (params: GridValueGetterParams) =>
      params.row.limitTypeParameter === 0 ? "ABS" : "%",
  },
  {
    field: "limitValue",
    headerName: "Limit Value",
    type: "number",
    valueGetter: (params: GridValueGetterParams) =>
      params.row.limitTypeParameter === 0
        ? "USD " + convertToMillion(params.row.limitValue) + "M"
        : params.row.limitValue,
  },
  { field: "dataMasterName", headerName: "Business Segment", width: 200 },
  {
    field: "effectiveFromDate",
    headerName: "Effective From",
    valueGetter: (params: GridValueGetterParams) => {
      const date = new Date(params.row.effectiveFromDate);
      return date.toLocaleDateString("en-us", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
    width: 140,
  },
  {
    field: "effectiveTillDate",
    headerName: "Effective Till",
    valueGetter: (params: GridValueGetterParams) => {
      const date = new Date(params.row.effectiveTillDate);
      return params.row.effectiveTillDate !== null
        ? date.toLocaleDateString("en-us", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "";
    },
    width: 140,
  },
  { field: "limitSpecificRule", headerName: "Rule" },
];

export const countryColumns: GridColDef[] = [
  { field: "limitName", headerName: "Limit Name", width: 250 },
  {
    field: "limitTypeParameter",
    headerName: "Limit Type",
    valueGetter: (params: GridValueGetterParams) =>
      params.row.limitTypeParameter === 0 ? "ABS" : "%",
  },
  {
    field: "limitValue",
    headerName: "Limit Value",
    type: "number",
    valueGetter: (params: GridValueGetterParams) =>
      params.row.limitTypeParameter === 0
        ? "USD " + convertToMillion(params.row.limitValue) + "M"
        : params.row.limitValue,
  },
  { field: "dataMasterName", headerName: "Country", width: 200 },
  { field: "siRatingTypeName", headerName: "SI Rating", width: 200 },
  {
    field: "effectiveFromDate",
    headerName: "Effective From",
    valueGetter: (params: GridValueGetterParams) => {
      const date = new Date(params.row.effectiveFromDate);
      return date.toLocaleDateString("en-us", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
    width: 140,
  },
  {
    field: "effectiveTillDate",
    headerName: "Effective Till",
    valueGetter: (params: GridValueGetterParams) => {
      const date = new Date(params.row.effectiveTillDate);
      return params.row.effectiveTillDate !== null
        ? date.toLocaleDateString("en-us", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "";
    },
    width: 140,
  },
  { field: "limitSpecificRule", headerName: "Rule" },
];
