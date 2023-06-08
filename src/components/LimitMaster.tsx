import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import * as React from "react";
import { useNavigate } from "react-router-dom";

type LimitMasterProps = {
  title: string;
  rows: any[];
  columns: GridColDef[];
  addMasterRoute: string;
};

const LimitMasterComponent = (props: LimitMasterProps) => {
  const { title, rows, columns, addMasterRoute } = props;
  const navigate = useNavigate();

  return (
    <Box>
      <Stack
        direction="row"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{ alignSelf: "flex-start", fontWeight: "bold" }}
        >
          {title}
        </Typography>
        <Button
          variant="outlined"
          name="add-master-btn"
          sx={{ alignSelf: "flex-end", fontSize: "0.7rem" }}
          onClick={() => navigate(addMasterRoute)}
        >
          + {title}
        </Button>
      </Stack>
      <DataGrid
        sx={{
          p: 2,
          mt: 2,
          "& .limit-master-row-active": {
            backgroundColor: "#E5F9DB",
          },
          "& .limit-master-row-active:hover": {
            backgroundColor: "#b5e48c",
          },
        }}
        rows={rows}
        columns={columns}
        disableColumnSelector
        disableDensitySelector
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 10 },
          },
        }}
        getRowClassName={(params) =>
          `limit-master-row-${params.row.isActive ? "active" : "inactive"}`
        }
        pageSizeOptions={[5, 10]}
        rowSelection={false}
        slots={{ toolbar: GridToolbar }}
      />
    </Box>
  );
};

const LimitMaster = React.memo(LimitMasterComponent);

export default LimitMaster;
