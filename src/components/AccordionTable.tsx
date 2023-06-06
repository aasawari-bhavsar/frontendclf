import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

type AccordionTableProps = {
  title: string;
  limits: number;
  expanded: string | false;
  handleChange: (
    panel: string
  ) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
  columns: GridColDef[];
  rows: any[];
};

const AccordionTable = (props: AccordionTableProps) => {
  const { title, limits, expanded, rows, handleChange, columns } = props;
  return (
    <Accordion
      expanded={expanded === title}
      onChange={handleChange(title)}
      sx={{ my: 0.8, p: 1, borderRadius: 1, boxShadow: 2 }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography
          sx={{
            width: "43%",
            flexShrink: 0,
            fontSize: "1.1rem",
            fontWeight: 425,
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ color: "text.secondary", fontWeight: 500 }}>
          {limits} Limits
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <DataGrid
          sx={{
            p: 2,
            mt: 2,
            "& .MuiDataGrid-footerContainer": {
              display: "none",
            },
          }}
          rows={rows}
          columns={columns}
          rowSelection={false}
        />
      </AccordionDetails>
    </Accordion>
  );
};

export default AccordionTable;
