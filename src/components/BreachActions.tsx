import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import * as React from "react";

const BreachActions = () => {
  const [anchorActions, setAnchorActions] = React.useState<null | HTMLElement>(
    null
  );
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorActions(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorActions(null);
  };
  return (
    <>
      <Box>
        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
          <MoreHorizIcon />
        </IconButton>
        <Menu
          sx={{ mt: 3, borderRadius: 2 }}
          id="menu-appbar"
          anchorEl={anchorActions}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          keepMounted
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          open={Boolean(anchorActions)}
          onClose={handleCloseUserMenu}
        >
          <MenuItem onClick={handleCloseUserMenu}>
            <ButtonBase sx={{ pt: 0, pb: 0 }} onClick={handleClickOpen}>
              <Typography variant="caption" fontWeight={500} textAlign="center">
                Approve with Limits
              </Typography>
            </ButtonBase>
          </MenuItem>
        </Menu>
      </Box>
      <Box>
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Approve with Limits</DialogTitle>
          <Divider />
          <DialogContent>
            <TextField
              id="adjusted-limit-value"
              sx={{ width: "100%" }}
              label="Adjusted Limit Value"
              variant="outlined"
              name="adjusted-limit-value"
              type="number"
              required
            />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="End Date"
                defaultValue={dayjs().add(1, "day")}
                sx={{ mt: 3, width: "100%" }}
                minDate={dayjs().add(1, "day")}
              />
            </LocalizationProvider>
            <TextField
              id="reason"
              sx={{ mt: 3, width: "100%" }}
              label="Reason"
              variant="outlined"
              name="reason"
              multiline
              rows={3}
              required
            />
          </DialogContent>
          <Divider />
          <DialogActions sx={{ my: 1, py: 1 }}>
            <Button variant="outlined" onClick={handleClose}>
              Close
            </Button>
            <Button variant="contained" onClick={handleClose}>
              Submit
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default BreachActions;
