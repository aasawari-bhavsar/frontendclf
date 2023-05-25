import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { useAppSelector } from "../hooks";


// TODO: Write unit tests

const LoadingIndicator: React.FC = () => {
  const { isLoading } = useAppSelector((state) => state.loader);
  return (
    <Backdrop
      sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={isLoading}
    >
      <CircularProgress color="primary" />
    </Backdrop>
  );
};

export default LoadingIndicator;
