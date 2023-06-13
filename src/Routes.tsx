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
  Error,
  Home,
  Approvals,
  LimitMasters,
} from "./pages";

const CLFRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="basic-checks" element={<BasicChecks />} />
        <Route
          path="business-segment-limit-details"
          element={<BusinessSegmentCheck />}
        />
        <Route path="limit-masters" element={<LimitMasters />} />
        <Route path="add-business-segment" element={<AddBusinessSegment />} />
        <Route path="add-country" element={<AddCountry />} />
        <Route path="add-sector" element={<AddSector />} />
        <Route path="add-sub-sector" element={<AddSubSector />} />
        <Route path="add-economic-group" element={<AddEconomicGroup />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="add-client" element={<AddClient />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </>
  );
};

export default CLFRoutes;
