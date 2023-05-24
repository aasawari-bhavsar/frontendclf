import Box from "@mui/material/Box";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import CLFRoutes from "./Routes";
import { Footer, Header, Sidebar } from "./components";
import { useAppSelector } from "./hooks";
import { SignIn } from "./pages";

const App: React.FunctionComponent = () => {
  const { header, subheader } = useAppSelector((state) => state.nav);
  const { isLoggedIn } = useAppSelector((state) => state.auth);

  return (
    <>
      <BrowserRouter>
        {isLoggedIn ? (
          <Box sx={{ display: "flex", height: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1 }}>
              <Header title={header} detail={subheader} />
              <CLFRoutes />
              <Footer />
            </Box>
          </Box>
        ) : (
          <SignIn />
        )}
      </BrowserRouter>
    </>
  );
};

export default App;
