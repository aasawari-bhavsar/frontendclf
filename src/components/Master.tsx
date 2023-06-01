import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import * as React from "react";
import { useNavigate } from "react-router-dom";

type MasterProps = {
  title?: string;
  rows: any[];
  columns: GridColDef[];
  addMasterRoute?: string;
};

const MasterComponent = (props: MasterProps) => {
  const { title = "", rows, columns, addMasterRoute = "/" } = props;
  const navigate = useNavigate();
  return (
    <Box>
      {title !== "" ? (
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
      ) : null}
      <DataGrid
        sx={{ p: 2, mt: 2 }}
        rows={rows}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 10 },
          },
        }}
        pageSizeOptions={[5, 10]}
        rowSelection={false}
      />
    </Box>
  );
};

const Master = React.memo(MasterComponent);

export default Master;
