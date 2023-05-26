import { Route, Routes } from "react-router-dom";
import {
  AddBusinessSegment,
  AddCountry,
  BasicChecks,
  BusinessSegmentCheck,
  Error,
  Home,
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
        <Route path="*" element={<Error />} />
      </Routes>
    </>
  );
};

export default CLFRoutes;
