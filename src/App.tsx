import Box from "@mui/material/Box";
import CLFRoutes from "./Routes";
import { Footer, Header, Sidebar } from "./components";
import { useAppSelector } from "./hooks";

const App = () => {
  const { header, subheader } = useAppSelector((state) => state.nav);

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1 }}>
        <Header title={header} detail={subheader} />
        <CLFRoutes />
        <Footer />
      </Box>
    </Box>
  );
};

export default App;
