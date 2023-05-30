type ResponseType = {
  id?: number;
  limitTypeId: number;
  limitName: string;
  limitTypeParameter: number;
  limitValue: number;
  businessSegment: number;
  segmentName: string;
  effectiveFromDate: string;
  effectiveTillDate?: string;
  businessSegmentSpecificRule?: string;
  userId: number;
  isActive: boolean;
  isBaseLimit: boolean;
  isTempLimit: boolean;
};

type LimitNamesData = {
  ClLimitId: number;
  ClLimitName: string;
};

type BusinessSegments = {
  clBusSegId: number;
  clBusSegName: string;
  clBusSegCode: string;
  clBusSegDesc: string;
  cl_Client: any[];
  cl_SegmentDateWiseEC: any[];
  cl_SegmentLimit: any[];
};

type Countries = {
  clCountryId: number;
  clCountryName: string;
};

type SIRating = {
  ClSIRatingTypeId: number;
  ClSIRatingTypeName: string;
};

type SectorType = {
  ClSecId: number;
  ClSecName: string;
};

type SubSectorType = {
  ClSubSecId: number;
  ClSubSecName: string;
};

type EconomicGroupType = {
  ClEcoGrpId: number;
  ClEcoGrpName: string;
};

type ProductDataType = {
  ClProdId: number;
  ClProdName: string;
};

type ProductType = {
  ClProdTypeId: number;
  ClProdTypeName: string;
};

type ClientType = {
  ClClientId: number;
  ClClientName: string;
  ClRating: string;
};

type ESGCatType = {
  ClEsgCatId: number;
  ClEsgCatName: string;
};

export type {
  ResponseType,
  LimitNamesData,
  BusinessSegments,
  Countries,
  SIRating,
  SectorType,
  EconomicGroupType,
  ESGCatType,
  SubSectorType,
  ProductDataType,
  ProductType,
  ClientType,
};
