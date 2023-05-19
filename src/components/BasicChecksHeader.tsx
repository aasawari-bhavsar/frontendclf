import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import * as dayjs from "dayjs";

interface HeaderProps {
  date: string;
  time: string;
  total: number;
  breaches: number;
  alerts: number;
}

const BasicChecksHeader: React.FC<HeaderProps> = (props) => {
  const { date, time, total, breaches, alerts } = props;

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        flexDirection: "row",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Typography variant="body1" sx={{ fontWeight: 450 }}>
          {date} at {time} | Daily Run
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <Typography variant="caption" mr={2} color="error" fontWeight={450}>
            {breaches}/{total} Breaches
          </Typography>
          <Typography variant="caption" fontWeight={450} color="warning.main">
            {alerts}/{total} Alerts
          </Typography>
        </Box>
      </Box>
      <Box>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Date"
            defaultValue={dayjs()}
            disableFuture
            format="DD MMMM"
            sx={{ width: "8rem" }}
            slotProps={{ textField: { size: "small" } }}
          />
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default BasicChecksHeader;
