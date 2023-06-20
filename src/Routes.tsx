import { Route, Routes } from "react-router-dom";
import {
  AddBusinessSegment,
  AddClient,
  AddCountry,
  AddEconomicGroup,
  AddProduct,
  AddSector,
  AddSubSector,
  BasicChecks,
  BusinessSegmentCheck,
  CountryCheck,
  DataMasters,
  Error,
  // AddLimitGroup,
  Home,
  Approvals,
  LimitMasters,
} from "./pages";

const CLFRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Basic checks routes */}
        <Route path="basic-checks" element={<BasicChecks />} />
        <Route
          path="business-segment-limit-details"
          element={<BusinessSegmentCheck />}
        />
        <Route path="country-limit-details" element={<CountryCheck />} />

        {/* Limit Groups Routes */}
        {/* <Route path="limit-groups" element={<LimitGroups />} />
        <Route path="add-limit-group" element={<AddLimitGroup />} /> */}

        {/* Limit Master Routes */}
        <Route path="limit-masters" element={<LimitMasters />} />
        <Route path="add-business-segment" element={<AddBusinessSegment />} />
        <Route path="add-country" element={<AddCountry />} />
        <Route path="add-sector" element={<AddSector />} />
        <Route path="add-sub-sector" element={<AddSubSector />} />
        <Route path="add-economic-group" element={<AddEconomicGroup />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="add-client" element={<AddClient />} />
        <Route path="approvals" element={<Approvals />} />

        {/* Data Master Routes */}
        <Route path="data-master" element={<DataMasters />} />

        {/* 404 Page Route */}
        <Route path="*" element={<Error />} />
      </Routes>
    </>
  );
};

export default CLFRoutes;
