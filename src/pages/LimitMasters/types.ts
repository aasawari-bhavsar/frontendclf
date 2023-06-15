type ResponseType = {
  id?: number;
  dataMasterId: string;
  dataMasterName: string;
  effectiveFromDate: string;
  effectiveTillDate: string;
  isActive: boolean;
  isBaseLimit: boolean;
  isTempLimit: boolean;
  limitName: string;
  limitSpecificRule?: string;
  limitTypeId: number;
  limitTypeParameter: number;
  limitValue: number;
  userId: number;
};

type LimitNamesData = {
  clLimitId: number;
  clLimitName: string;
  clLimitCode?: string;
  clLimitDesc?: string;
  clLimitGrpId?: number;
  clLimitIsActive?: boolean;
  clLimitLongTermValue?: string;
  clLimitObligorNetWorthFlg?: boolean;
  clLimitOnAllocatedFlg?: boolean;
  clLimitOnIDBNetworthFlg?: boolean;
  clLimitOnTotalExposureFlg?: boolean;
  clLimitOnTotalProjectCostFlg?: boolean;
  clLimitShortTermValue?: string;
  clLimitTotalEquityExposureFlg?: boolean;
  clLimitTotalExpandedAssetsFlg?: boolean;
};

type BusinessSegments = {
  clBusSegDesc: string;
  clBusSegId: number;
  code: string;
  id: number;
  name: string;
};

type Countries = {
  id: number;
  clCountryId: number;
  name: string;
  code: string;
  clCountryFCRating: string;
  clCountryLCRating: string;
  clSIRatingTypeId: number;
  clTransOrgRatingTypeId: number;
  clSIRatingType: {
    clSIRatingTypeId: number;
    clSIRatingTypeName: string;
  };
  clTransOrgRatingType: {
    clTransOrgRatingTypeId: number;
    clTransOrgRatingTypeName: string;
  };
};

type SIRating = {
  clSIRatingTypeId: number;
  clSIRatingTypeName: string;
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
