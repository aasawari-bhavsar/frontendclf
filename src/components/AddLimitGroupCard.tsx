import Box from "@mui/material/Box";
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

type AddLimitGroupCardProps = {
  index: number;
  record: {
    limitType: string;
    limitValue: string;
    updatedName: string;
    isActive: boolean;
  };
};
const AddLimitGroupCard = (props: AddLimitGroupCardProps) => {
  const { index, record } = props;
  return (
    <Box sx={{ flexDirection: "row" }}>
      <FormControl>
        <InputLabel id={`limit-type${index}-label`}>
          Select Limit Type
        </InputLabel>
        <Select
          labelId={`limit-type${index}-label`}
          id={`limit-type${index}-select`}
          name="limit-type0-select"
          label="Select Limit Type"
          sx={{ mr: 2, minWidth: "24rem" }}
        >
          <MenuItem>EC Country Limit</MenuItem>
          <MenuItem>Long Term Risk Country Limit</MenuItem>
          <MenuItem>Nominal Country Limit</MenuItem>
          <MenuItem>EC Country Limit</MenuItem>
        </Select>
      </FormControl>
      <TextField
        id={`limit${index}-value`}
        sx={{ minWidth: "12rem", mr: 2 }}
        label="Limit Value"
        variant="outlined"
        name={`limit${index}-value`}
        type="number"
      />
      <TextField
        id={`rename${index}-limit`}
        sx={{ minWidth: "18rem", mr: 2 }}
        label="Rename Limit For This Group"
        variant="outlined"
        name={`rename${index}-limit`}
      />
      <FormControl>
        <FormLabel id={`status${index}-label`}>Status</FormLabel>
        <RadioGroup
          row
          aria-labelledby={`status${index}-label`}
          name={`status${index}`}
          defaultValue={record.isActive}
        >
          <FormControlLabel value={true} control={<Radio />} label="Active" />
        </RadioGroup>
      </FormControl>
      <Divider sx={{ my: 2 }} />
    </Box>
  );
};

export default AddLimitGroupCard;
