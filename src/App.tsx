import { IPublicClientApplication } from "@azure/msal-browser";
import {
  AuthenticatedTemplate,
  MsalProvider,
  UnauthenticatedTemplate,
} from "@azure/msal-react";
import Box from "@mui/material/Box";
import CLFRoutes from "./Routes";
import { Footer, Header, Sidebar } from "./components";
import { useAppSelector } from "./hooks";
import { SignIn } from "./pages";

type AppProps = {
  pca: IPublicClientApplication;
};

const App = ({ pca }: AppProps) => {
  const { header, subheader } = useAppSelector((state) => state.nav);

  return (
    <MsalProvider instance={pca}>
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
    </MsalProvider>
  );
};

export default App;
