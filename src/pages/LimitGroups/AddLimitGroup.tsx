import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import dayjs from "dayjs";
import * as React from "react";
import { CardBody, AddLimitGroupCard } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader } from "../../store";

const AddLimitGroup = () => {
  const [limitGrpName, setLimitGrpname] = React.useState<string>("");
  const [startDate, setStartDate] = React.useState<dayjs.Dayjs>(dayjs());
  const [endDate, setEndDate] = React.useState<dayjs.Dayjs>(
    dayjs().add(1, "day")
  );
  const [schedule, setSchedule] = React.useState<string>("");
  const [checkType, setCheckType] = React.useState<string>("");
  const [limitTypes, setLimitTypes] = React.useState([
    { limitType: "", limitValue: "", updatedName: "", isActive: true },
  ]);

  useDocumentTitle("Add Limit Group");
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    const navData = {
      selected: "limit-groups",
      header: "Add Limit Group",
      subheader: "Limit Management - Limit Groups - Add Limit Group",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  return (
    <CardBody withHeader={false}>
      <Typography
        variant="subtitle1"
        component="div"
        sx={{ flexGrow: 1, p: 2, fontWeight: 500, lineHeight: 2 }}
      >
        Add Limit Group
      </Typography>
      <Divider />
      <Box component="form">
        <Box sx={{ p: 2 }}>
          <Box sx={{ p: 2, flexDirection: "row" }}>
            <TextField
              id="limit-group-name"
              sx={{ minWidth: "35rem", mr: 2 }}
              label="Limit Group Name"
              variant="outlined"
              name="limit-group-name"
              value={limitGrpName}
              onChange={(event) =>
                setLimitGrpname(event.target.value as string)
              }
              required
            />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Start Date"
                defaultValue={dayjs()}
                sx={{ mr: 2, minWidth: "16rem" }}
                disablePast
                value={startDate}
                onChange={(value) => setStartDate(dayjs(value))}
              />
              <DatePicker
                label="End Date"
                defaultValue={dayjs().add(1, "day")}
                sx={{ minWidth: "16rem" }}
                disablePast
                onChange={(value) => setEndDate(dayjs(value))}
                value={endDate}
                minDate={startDate.add(1, "day")}
              />
            </LocalizationProvider>
          </Box>
          <Box sx={{ p: 2, flexDirection: "row" }}>
            <FormControl>
              <InputLabel id="schedule-label">Select Schedule</InputLabel>
              <Select
                labelId="schedule-label"
                id="schedule-select"
                name="schedule-select"
                value={schedule}
                label="Select Schedule"
                onChange={(event) => setSchedule(event.target.value as string)}
                sx={{ minWidth: "17rem", mr: 2 }}
                required
              >
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
                <MenuItem value="monthly">Monthly</MenuItem>
              </Select>
            </FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <TimePicker
                label="Select Run Time"
                sx={{ mr: 2, minWidth: "17rem" }}
              />
            </LocalizationProvider>
            <FormControl>
              <FormLabel id="check-type-label">Check Type</FormLabel>
              <RadioGroup
                row
                aria-labelledby="check-type-label"
                name="check-type"
                defaultValue="portfolio"
                value={checkType}
                onChange={(event) => setCheckType(event.target.value as string)}
              >
                <FormControlLabel
                  value="portfolio"
                  control={<Radio />}
                  label="Portfolio Check"
                />
                <FormControlLabel
                  value="trans"
                  control={<Radio />}
                  label="Trans Check"
                />
              </RadioGroup>
            </FormControl>
          </Box>
          <Box sx={{ p: 2, flexDirection: "row" }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Select Limit Types
            </Typography>
          </Box>
          <Box
            flexGrow={1}
            sx={{ backgroundColor: "#F0F0F0", borderRadius: 1, padding: 2 }}
          >
            {limitTypes.map((record, index) => {
              return (
                <AddLimitGroupCard key={index} index={index} record={record} />
              );
            })}
            <Button
              variant="contained"
              onClick={() => {
                setLimitTypes([
                  ...limitTypes,
                  {
                    limitType: "",
                    limitValue: "",
                    updatedName: "",
                    isActive: false,
                  },
                ]);
              }}
            >
              + Add Another Limit
            </Button>
          </Box>
        </Box>
      </Box>
      <Divider />
      <Box sx={{ p: 2, display: "flex", justifyContent: "flex-end" }}>
        <Box sx={{ mr: 2 }}>
          <Button variant="outlined">Cancel</Button>
          <Button variant="contained" sx={{ ml: 2 }} type="submit">
            Add
          </Button>
        </Box>
      </Box>
    </CardBody>
  );
};

export default AddLimitGroup;
