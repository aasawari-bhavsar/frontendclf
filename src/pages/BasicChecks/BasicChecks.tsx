import BorderOuterOutlinedIcon from "@mui/icons-material/BorderOuterOutlined";
import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import CategoryIcon from "@mui/icons-material/Category";
import Groups3OutlinedIcon from "@mui/icons-material/Groups3Outlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import MediationIcon from "@mui/icons-material/Mediation";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import Box from "@mui/material/Box";
import { BasicChecksHeader, LimitCard } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import { setHeader } from "../../store";

export default function BasicChecks() {
  useDocumentTitle("Basic Checks");

  const dispatch = useAppDispatch();

  const navData = {
    selected: "basic-checks",
    header: "Basic Checks",
    subheader: "Home - Basic Checks",
  };

  dispatch(setHeader(navData));

  const limits = [
    {
      title: "Country",
      breaches: 1,
      alerts: 4,
      passed: 6,
      icon: <LanguageOutlinedIcon />,
      route: "/country-limit-details",
    },
    {
      title: "Sector Limit",
      breaches: 1,
      alerts: 4,
      passed: 6,
      icon: <BorderOuterOutlinedIcon />,
      route: "/sector-limit-details",
    },
    {
      title: "Sub-Sector Limit",
      breaches: 1,
      alerts: 4,
      passed: 6,
      icon: <MediationIcon />,
      route: "/subsector-limit-details",
    },
    {
      title: "Economic Group Limit",
      breaches: 1,
      alerts: 4,
      passed: 6,
      icon: <BrokenImageOutlinedIcon />,
      route: "/economic-group-limit-details",
    },
    {
      title: "Client Limit",
      breaches: 1,
      alerts: 4,
      passed: 6,
      icon: <Groups3OutlinedIcon />,
      route: "/client-limit-details",
    },
    {
      title: "Product Limit",
      breaches: 1,
      alerts: 4,
      passed: 6,
      icon: <CategoryIcon />,
      route: "/product-limit-details",
    },
    {
      title: "Business Segment Limit",
      breaches: 1,
      alerts: 4,
      passed: 6,
      icon: <SignalCellularAltIcon />,
      route: "/business-segment-limit-details",
    },
  ];

  return (
    <Box sx={{ mt: 12, ml: 4, mr: 2, mb: 10 }}>
      <BasicChecksHeader date="Mar, 7 2023" time="8:30AM" total={30} alerts={4} breaches={5} />
      <Box sx={{ p: 2, mt: 2 }}>
        {limits.map((limit, index) => (
          <LimitCard
            key={index}
            title={limit.title}
            breaches={limit.breaches}
            alerts={limit.alerts}
            passed={limit.passed}
            icon={limit.icon}
            route={limit.route}
            active={false}
          />
        ))}
      </Box>
    </Box>
  );
}
