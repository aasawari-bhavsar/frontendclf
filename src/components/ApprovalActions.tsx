import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import * as React from "react";

const ApprovalActions = () => {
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
          <MenuItem key={0} onClick={handleCloseUserMenu}>
            <ButtonBase sx={{ pt: 0, pb: 0 }} onClick={handleClickOpen}>
              <Typography variant="caption" fontWeight={500} textAlign="center">
                Approve
              </Typography>
            </ButtonBase>
          </MenuItem>
          <MenuItem key={1} onClick={handleCloseUserMenu}>
            <ButtonBase sx={{ pt: 0, pb: 0 }} onClick={handleClickOpen}>
              <Typography variant="caption" fontWeight={500} textAlign="center">
                Reject
              </Typography>
            </ButtonBase>
          </MenuItem>
        </Menu>
      </Box>
      <Box>
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Confirm</DialogTitle>
          <Divider />
          <DialogContent>
            <DialogContentText>
              Please provide a reason for your action
            </DialogContentText>

            <TextField
              id="reason"
              sx={{ mt: 1, width: "100%" }}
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

export default ApprovalActions;
