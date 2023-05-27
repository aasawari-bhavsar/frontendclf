import Box from "@mui/material/Box";
import {
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
} from "@azure/msal-react";
import { BrowserRouter } from "react-router-dom";
import CLFRoutes from "./Routes";
import { Footer, Header, Sidebar } from "./components";
import { useAppSelector } from "./hooks";
import { SignIn } from "./pages";
import { MsalProvider } from "@azure/msal-react";
import { IPublicClientApplication } from "@azure/msal-browser";

type AppProps = {
  pca: IPublicClientApplication;
};

const App = ({ pca }: AppProps) => {
  const { header, subheader } = useAppSelector((state) => state.nav);
  // const { isLoggedIn } = useAppSelector((state) => state.auth);

  return (
    <MsalProvider instance={pca}>
      <BrowserRouter>
        <AuthenticatedTemplate>
          <Box sx={{ display: "flex", height: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1 }}>
              <Header title={header} detail={subheader} />
              <CLFRoutes />
              <Footer />
            </Box>
          </Box>
        </AuthenticatedTemplate>
        <UnauthenticatedTemplate>
          <SignIn />
        </UnauthenticatedTemplate>
      </BrowserRouter>
    </MsalProvider>
  );
};

export default App;
