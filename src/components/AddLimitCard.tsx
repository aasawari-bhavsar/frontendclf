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
import Select, { SelectChangeEvent } from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { CardBody, LoadingIndicator } from ".";
import { useAppDispatch, useAppSelector } from "../hooks";
import {
  setBaseLimit,
  setEndDate,
  setIsActive,
  setLimitName,
  setLimitType,
  setLimitValue,
  setStartDate,
} from "../store";

type AddLimitCardProps = {
  title: string;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  children?: React.ReactNode;
};

const AddLimitCard = ({ title, handleSubmit, children }: AddLimitCardProps) => {
  const {
    limitName,
    limitNames,
    endDateDisabled,
    limitType,
    startDate,
    isActive,
    endDate,
    baseLimit,
    limitValue,
  } = useAppSelector((state) => state.limitMaster);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleLimitTypeChange = (event: SelectChangeEvent<string>) => {
    if ((event.target.value as string) === "1" && parseInt(limitValue) > 99) {
      dispatch(setLimitValue({ limitValue: "99" }));
    }
    dispatch(setLimitType({ limitType: event.target.value as string }));
  };

  const handleLimitValueChange = (value: string) => {
    if (limitType === "1" && parseInt(value) > 99) {
      return;
    }
    dispatch(setLimitValue({ limitValue: value }));
  };

  return (
    <CardBody withHeader={false}>
      <Typography
        variant="subtitle1"
        component="div"
        sx={{ flexGrow: 1, p: 2, fontWeight: "bold", lineHeight: 2 }}
      >
        {title}
      </Typography>
      <Divider />
      <Box component="form" onSubmit={handleSubmit}>
        <Box sx={{ p: 2 }}>
          <Box sx={{ p: 2, flexDirection: "row" }}>
            <FormControl>
              <InputLabel id="limit-name-label">Limit Name</InputLabel>
              <Select
                labelId="limit-name-label"
                id="limit-name-select"
                name="limit-name-select"
                value={limitName}
                label="Limit Name"
                onChange={(event) =>
                  dispatch(
                    setLimitName({ limitName: event.target.value as string })
                  )
                }
                sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
                required
              >
                {limitNames.map((limitName) => (
                  <MenuItem
                    key={limitName.clLimitId}
                    value={limitName.clLimitId}
                  >
                    {limitName.clLimitName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl>
              <InputLabel id="limit-type-label">
                Limit Type Parameter
              </InputLabel>
              <Select
                labelId="limit-type-label"
                id="limit-type-select"
                name="limit-type-select"
                value={limitType}
                label="Limit Type Parameter"
                onChange={handleLimitTypeChange}
                sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
                required
              >
                <MenuItem key={0} value="0">
                  Absolute
                </MenuItem>
                <MenuItem key={1} value="1">
                  Percentage
                </MenuItem>
              </Select>
            </FormControl>
            <TextField
              id="limit-value"
              sx={{ minWidth: "22rem" }}
              label="Limit Value"
              variant="outlined"
              name="limit-value"
              value={limitValue}
              type="number"
              onChange={(event) =>
                handleLimitValueChange(event.target.value as string)
              }
              required
            />
          </Box>
          {children}
          <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Effective From Date"
                defaultValue={dayjs()}
                sx={{ mr: 2, minWidth: "22rem", maxWidth: "22rem" }}
                disablePast
                value={dayjs(startDate)}
                onChange={(value) =>
                  dispatch(
                    setStartDate({
                      startDate: dayjs(value).format("YYYY-MM-DD"),
                    })
                  )
                }
              />
              <DatePicker
                label="Effective Till Date"
                defaultValue={dayjs()}
                sx={{ mr: 2, minWidth: "22rem", maxWidth: "22rem" }}
                disabled={endDateDisabled}
                disablePast
                onChange={(value) =>
                  dispatch(
                    setEndDate({ endDate: dayjs(value).format("YYYY-MM-DD") })
                  )
                }
                value={dayjs(endDate)}
                minDate={dayjs(startDate)}
              />
            </LocalizationProvider>
            <FormControl>
              <FormLabel id="active-radio-label">Active Flag</FormLabel>
              <RadioGroup
                row
                aria-labelledby="active-radio-label"
                name="active-radio"
                defaultValue={true}
                value={isActive}
                onChange={() => dispatch(setIsActive({ isActive: !isActive }))}
              >
                <FormControlLabel
                  value={true}
                  control={<Radio />}
                  label="Yes"
                />
                <FormControlLabel
                  value={false}
                  control={<Radio />}
                  label="No"
                />
              </RadioGroup>
            </FormControl>
          </Box>
          <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
            <FormControl>
              <RadioGroup
                row
                aria-labelledby="base-radio-label"
                name="base-radio"
                defaultValue={true}
                value={baseLimit}
                onChange={() => dispatch(setBaseLimit({ value: !baseLimit }))}
              >
                <FormControlLabel
                  value={true}
                  control={<Radio />}
                  label="Permanent Limit"
                />
                <FormControlLabel
                  value={false}
                  control={<Radio />}
                  label="Temp Limit"
                />
              </RadioGroup>
            </FormControl>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ p: 2, display: "flex", justifyContent: "flex-end" }}>
          <Box sx={{ mr: 2 }}>
            <Button
              variant="outlined"
              onClick={() => {
                navigate("/limit-masters");
              }}
            >
              Cancel
            </Button>
            <Button variant="contained" sx={{ ml: 2 }} type="submit">
              Add
            </Button>
          </Box>
        </Box>
      </Box>
      <LoadingIndicator />
    </CardBody>
  );
};

export default AddLimitCard;
