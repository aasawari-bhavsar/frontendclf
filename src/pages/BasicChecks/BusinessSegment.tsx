import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridValueGetterParams } from "@mui/x-data-grid";
import { BasicChecksHeader, CardBody, LimitCard } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader } from "../../store";

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "firstName", headerName: "First name", width: 130 },
  { field: "lastName", headerName: "Last name", width: 130 },
  {
    field: "age",
    headerName: "Age",
    type: "number",
    width: 90,
  },
  {
    field: "fullName",
    headerName: "Full name",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (params: GridValueGetterParams) =>
      `${params.row.firstName || ""} ${params.row.lastName || ""}`,
  },
];

const rows = [
  { id: 1, lastName: "Snow", firstName: "Jon", age: 35 },
  { id: 2, lastName: "Lannister", firstName: "Cersei", age: 42 },
  { id: 3, lastName: "Lannister", firstName: "Jaime", age: 45 },
  { id: 4, lastName: "Stark", firstName: "Arya", age: 16 },
  { id: 5, lastName: "Targaryen", firstName: "Daenerys", age: null },
  { id: 6, lastName: "Melisandre", firstName: null, age: 150 },
  { id: 7, lastName: "Clifford", firstName: "Ferrara", age: 44 },
  { id: 8, lastName: "Frances", firstName: "Rossini", age: 36 },
  { id: 9, lastName: "Roxie", firstName: "Harvey", age: 65 },
];

const BusinessSegment = () => {
  useDocumentTitle("Business Segment Limit");

  const dispatch = useAppDispatch();

  const navData = {
    selected: "basic-checks",
    header: "Basic Checks",
    subheader: "Home - Basic Checks - Business Segment Limit",
  };

  dispatch(setHeader(navData));
  return (
    <Box sx={{ mt: 12, ml: 4, mr: 2, mb: 10 }}>
      <BasicChecksHeader date="Mar, 7 2023" time="8:30AM" total={30} alerts={4} breaches={5} />
      <CardBody withHeader>
        <LimitCard
          title="Business Segment Limit"
          breaches={4}
          alerts={1}
          passed={7}
          icon={<SignalCellularAltIcon />}
          route="#"
          active={true}
        />
        <DataGrid
          sx={{ p: 2, mt: 2 }}
          rows={rows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 5 },
            },
          }}
          pageSizeOptions={[5, 10]}
          rowSelection={false}
        />
      </CardBody>
    </Box>
  );
};

export default BusinessSegment;
