import { GridColDef, GridValueGetterParams } from "@mui/x-data-grid";

export const businessSegmentColumns: GridColDef[] = [
    // { field: "limitTypeId", headerName: "Id", },
    { field: "limitName", headerName: "Limit Name", width: 215 },
    {
      field: "limitTypeParameter",
      headerName: "Limit Type",
      valueGetter: (params: GridValueGetterParams) =>
        params.row.limitTypeParameter === 0 ? "ABS" : "%",
    },
    { field: "limitValue", headerName: "Limit Value" },
    // { field: "businessSegment", headerName: "First name", width: 130 },
    { field: "segmentName", headerName: "Business Segment", width: 200},
    {
      field: "effectiveFromDate",
      headerName: "Effective From",
      valueGetter: (params: GridValueGetterParams) => {
        const date = new Date(params.row.effectiveFromDate);
        // console.log(date)
        return date.toLocaleDateString("en-us", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });
      },
      width: 140
    },
    {
      field: "effectiveTillDate",
      headerName: "Effective Till",
      valueGetter: (params: GridValueGetterParams) => {
        const date = new Date(params.row.effectiveTillDate);
        return params.row.effectiveTillDate!==null?(date.toLocaleDateString("en-us", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })):"";
      },
      width: 140
    },
    { field: "businessSegmentSpecificRule", headerName: "Rule" },
    // { field: "userId", headerName: "ID", width: 70 },
    // { field: "isActive", headerName: "First name", width: 130 },
    // { field: "isBaseLimit", headerName: "Last name", width: 130 },
    // { field: "isTempLimit", headerName: "Last name", width: 130 },
  ];


export const screens = [
    // {
    //   title: "Countries",
    //   rows: rows,
    //   columns: columns,
    //   addMasterRoute: "add-country",
    // },
    // {
    //   title: "Sector",
    //   rows: rows,
    //   columns: columns,
    //   addMasterRoute: "add-sector",
    // },
    // {
    //   title: "Sub-Sector",
    //   rows: rows,
    //   columns: columns,
    //   addMasterRoute: "add-sub-sector",
    // },
    // {
    //   title: "Economic Group",
    //   rows: rows,
    //   columns: columns,
    //   addMasterRoute: "add-economic-group",
    // },
    // {
    //   title: "Client",
    //   rows: rows,
    //   columns: columns,
    //   addMasterRoute: "add-client",
    // },
    // {
    //   title: "Product",
    //   rows: rows,
    //   columns: columns,
    //   addMasterRoute: "add-product",
    // },
    {
      title: "Business Segment",
      rows: [],
      columns: businessSegmentColumns,
      addMasterRoute: "/add-business-segment",
    },
    // {
    //   title: "Transaction Origin",
    //   rows: rows,
    //   columns: columns,
    //   addMasterRoute: "add-transaction-origin",
    // },
  ];