import Box from "@mui/material/Box";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import CLFRoutes from "./Routes";
import { Footer, Header, Sidebar } from "./components";
import { useAppSelector } from "./hooks";

const App: React.FunctionComponent = () => {
  const { header, subheader } = useAppSelector((state) => state.nav);

  return (
    <>
      <BrowserRouter>
        <Box sx={{ display: "flex", height: "100vh" }}>
          <Sidebar />
          <Box sx={{ flexGrow: 1 }}>
            <Header title={header} detail={subheader} />
            <CLFRoutes />
            <Footer />
          </Box>
        </Box>
      </BrowserRouter>
    </>
  );
};

export default App;
