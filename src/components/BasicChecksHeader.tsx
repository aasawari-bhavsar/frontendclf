import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import * as dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "../hooks";
import { setSelectedDate } from "../store";

const BasicChecksHeader: React.FC = () => {
  // const { total, breaches, alerts } = props;
  const { selectedDate, totalAlert, totalBreach, totalChecks, totalPassed } =
    useAppSelector((state) => state.basicCheck);
  const dispatch = useAppDispatch();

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
          {dayjs(selectedDate).toDate().toDateString()} | Daily Run
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <Typography variant="caption" mr={2} color="error" fontWeight={450}>
            {totalBreach}/{totalChecks} Breaches
          </Typography>
          <Typography variant="caption" fontWeight={450} color="warning.main">
            {totalAlert}/{totalChecks} Alerts
          </Typography>
        </Box>
      </Box>
      <Box>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Date"
            defaultValue={dayjs(selectedDate)}
            disableFuture
            format="DD MMMM"
            sx={{ width: "8rem" }}
            minDate={dayjs("2023-05-22")}
            value={dayjs(selectedDate)}
            slotProps={{ textField: { size: "small" } }}
            onChange={(value) =>
              dispatch(
                setSelectedDate({
                  selectedDate: dayjs(value).format("YYYY-MM-DD"),
                })
              )
            }
          />
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default BasicChecksHeader;
