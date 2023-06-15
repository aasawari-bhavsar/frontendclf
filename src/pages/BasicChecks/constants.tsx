import BorderOuterOutlinedIcon from "@mui/icons-material/BorderOuterOutlined";
import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import CategoryIcon from "@mui/icons-material/Category";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import Groups3OutlinedIcon from "@mui/icons-material/Groups3Outlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import MediationIcon from "@mui/icons-material/Mediation";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import Box from "@mui/material/Box";
import {
  GridColDef,
  GridRenderCellParams,
  GridValueGetterParams,
} from "@mui/x-data-grid";
import { convertToMillion } from "../../utils";

export const limits = [
  {
    title: "Country",
    breachCount: 1,
    alertCount: 0,
    successCount: 0,
    icon: <LanguageOutlinedIcon />,
    route: "/country-limit-details",
  },
  {
    title: "Sector Limit",
    breachCount: 1,
    alertCount: 0,
    successCount: 0,
    icon: <BorderOuterOutlinedIcon />,
    route: "/sector-limit-details",
  },
  {
    title: "Sub-Sector Limit",
    breachCount: 0,
    alertCount: 0,
    successCount: 0,
    icon: <MediationIcon />,
    route: "/subsector-limit-details",
  },
  {
    title: "Economic Group Limit",
    breachCount: 0,
    alertCount: 0,
    successCount: 0,
    icon: <BrokenImageOutlinedIcon />,
    route: "/economic-group-limit-details",
  },
  {
    title: "Client Limit",
    breachCount: 0,
    alertCount: 0,
    successCount: 0,
    icon: <Groups3OutlinedIcon />,
    route: "/client-limit-details",
  },
  {
    title: "Product Limit",
    breachCount: 0,
    alertCount: 0,
    successCount: 0,
    icon: <CategoryIcon />,
    route: "/product-limit-details",
  },
  {
    title: "Business Segment Limit",
    breachCount: 0,
    alertCount: 0,
    successCount: 0,
    icon: <SignalCellularAltIcon />,
    route: "/business-segment-limit-details",
  },
];

export const initialState = {
  countryLimit: {
    alertCount: 0,
    breachCount: 0,
    successCount: 0,
    lastRunDate: "0001-01-01T00:00:00",
  },
  sectorLimit: {
    alertCount: 0,
    breachCount: 0,
    successCount: 0,
    lastRunDate: "0001-01-01T00:00:00",
  },
  subSectorLimit: {
    alertCount: 0,
    breachCount: 0,
    successCount: 0,
    lastRunDate: "0001-01-01T00:00:00",
  },
  economicGroupLimit: {
    alertCount: 0,
    breachCount: 0,
    successCount: 0,
    lastRunDate: "0001-01-01T00:00:00",
  },
  clientLimit: {
    alertCount: 0,
    breachCount: 0,
    successCount: 0,
    lastRunDate: "0001-01-01T00:00:00",
  },
  productLimit: {
    alertCount: 0,
    breachCount: 0,
    successCount: 0,
    lastRunDate: "0001-01-01T00:00:00",
  },
  businessSegmentLimit: {
    alertCount: 0,
    breachCount: 0,
    successCount: 0,
    lastRunDate: "2023-05-22T19:28:33.297",
  },
  totalAlert: 0,
  totalBreach: 0,
  totalChecks: 0,
  totalPassed: 0,
};

export const businessSegmentcolumns: GridColDef[] = [
  { field: "limitName", headerName: "Business Segment", width: 220 },
  { field: "limitCode", headerName: "Business Segment Code", minWidth: 200 },
  {
    field: "economicCapitalLimit",
    headerName: "EC Limit*",
    width: 150,
    valueGetter: (params: GridValueGetterParams) =>
      convertToMillion(params.row.economicCapitalLimit),
  },
  {
    field: "economicCapital ",
    headerName: "EC Utilization*",
    width: 150,
    valueGetter: (params: GridValueGetterParams) =>
      convertToMillion(params.row.economicCapital),
  },
  {
    field: "limitUtilization",
    headerName: "Limit Utilization",
    align: "right",
    width: 150,
    renderCell: (params: GridRenderCellParams) => (
      <Box>
        {Math.round((params.row.limitUtilization + Number.EPSILON) * 100) / 100}
        %{" "}
        <FiberManualRecordIcon
          sx={{
            width: "0.94rem",
            height: "0.94rem",
            color:
              params.row.riskLevel === 0
                ? "#50CD89"
                : params.row.riskLevel === 1
                ? "#FFC700"
                : "#F1416C",
          }}
        />
      </Box>
    ),
  },
  {
    field: "headroom",
    headerName: "Headroom*",
    width: 120,
    valueGetter: (params: GridValueGetterParams) =>
      convertToMillion(params.row.headroom),
  },
  {
    field: "action",
    headerName: "Actions",
    width: 80,
    align: "center",
    renderCell: (params: GridRenderCellParams) => {
      const node =
        params.row.limitUtilization > 100 ? <MoreHorizIcon /> : <Box></Box>;
      return node;
    },
  },
];

export const countryColumns: GridColDef[] = [
  { field: "limitName", headerName: "Country", width: 220 },
  { field: "limitCode", headerName: "Country Code", minWidth: 200 },
  {
    field: "economicCapitalLimit",
    headerName: "EC Limit*",
    width: 150,
    valueGetter: (params: GridValueGetterParams) =>
      convertToMillion(params.row.economicCapitalLimit),
  },
  {
    field: "economicCapital ",
    headerName: "EC Utilization*",
    width: 150,
    valueGetter: (params: GridValueGetterParams) =>
      convertToMillion(params.row.economicCapital),
  },
  {
    field: "limitUtilization",
    headerName: "Limit Utilization",
    align: "right",
    width: 150,
    renderCell: (params: GridRenderCellParams) => (
      <Box>
        {Math.round((params.row.limitUtilization + Number.EPSILON) * 100) / 100}
        %{" "}
        <FiberManualRecordIcon
          sx={{
            width: "0.94rem",
            height: "0.94rem",
            color:
              params.row.riskLevel === 0
                ? "#50CD89"
                : params.row.riskLevel === 1
                ? "#FFC700"
                : "#F1416C",
          }}
        />
      </Box>
    ),
  },
  {
    field: "headroom",
    headerName: "Headroom*",
    width: 120,
    valueGetter: (params: GridValueGetterParams) =>
      convertToMillion(params.row.headroom),
  },
  {
    field: "action",
    headerName: "Actions",
    width: 80,
    align: "center",
    renderCell: (params: GridRenderCellParams) => {
      const node =
        params.row.limitUtilization > 100 ? <MoreHorizIcon /> : <Box></Box>;
      return node;
    },
  },
];
