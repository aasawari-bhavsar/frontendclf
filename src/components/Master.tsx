import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import * as React from "react";

type MasterProps = {
  idCol: string;
  rows: any[];
  columns: GridColDef[];
};

const DataMasterComponent = (props: MasterProps) => {
  const { idCol, rows, columns } = props;

  return (
    <Box>
      <DataGrid
        disableColumnFilter
        disableColumnSelector
        disableDensitySelector
        sx={{ p: 2, mt: 2 }}
        rows={rows}
        columns={columns}
        getRowId={(row) =>
          idCol === "clCountryId"
            ? row?.clCountryId
            : idCol === "clProdid"
            ? row?.clProdid
            : idCol === "clClientId"
            ? row?.clClientId
            : row.id
        }
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 10 },
          },
        }}
        pageSizeOptions={[5, 10, 50, 100]}
        rowSelection={false}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            quickFilterProps: { debounceMs: 500 },
            // csvOptions: { disableToolbarButton: true },
            // printOptions: { disableToolbarButton: true },
          },
        }}
      />
    </Box>
  );
};

const DataMaster = React.memo(DataMasterComponent);

export default DataMaster;
