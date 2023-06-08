import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../hooks";

type LimitCardProps = {
  icon: React.ReactNode;
  title: string;
  breachCount: number;
  alertCount: number;
  successCount: number;
  route: string;
  active: boolean;
};

const LimitCard = (props: LimitCardProps) => {
  const { title, breachCount, alertCount, successCount, icon, route, active } =
    props;

  const navigate = useNavigate();
  const { selectedDate } = useAppSelector((state) => state.basicCheck);

  const dateObj = new Date(dayjs(selectedDate).toISOString());

  return (
    <Card
      variant="outlined"
      sx={{
        minWidth: "50rem",
        borderRadius: 2,
        borderBottomLeftRadius: active ? 0 : null,
        borderBottomRightRadius: active ? 0 : null,
        mb: 1,
        backgroundColor: active ? "primary.main" : "white",
      }}
      onClick={() => navigate(route)}
    >
      <CardActionArea>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                color: active ? "white" : "primary.main",
              }}
            >
              {icon}
              <Typography variant="body1" sx={{ fontWeight: 450 }} ml={1}>
                {title}
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="caption"
                color={active ? "white" : "primary"}
                sx={{
                  mr: 14,
                  fontWeight: 500,
                }}
              >
                {dateObj.toLocaleDateString("en-us", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  backgroundColor: "warning.light",
                  py: 1,
                  px: 2,
                  mr: 2,
                  borderRadius: 1,
                  color: "warning.dark",
                }}
              >
                {alertCount} Alerts
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  backgroundColor: "error.light",
                  py: 1,
                  px: 2,
                  mr: 2,
                  borderRadius: 1,
                  color: "error.dark",
                }}
              >
                {breachCount} Breaches
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  backgroundColor: "success.light",
                  py: 1,
                  px: 2,
                  mr: 2,
                  borderRadius: 1,
                  color: "success.dark",
                }}
              >
                {successCount} Passed
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default LimitCard;
