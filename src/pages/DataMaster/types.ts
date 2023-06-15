export type CountriesType = {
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

export type ProductType = {
  id: number;
  clProdid: number;
  name: string;
  code: string;
  clProdTypeId: number;
  clProdCategory: string;
  clProdDesc: string;
  clProductType: {
    clProdDesc: string;
    clProdTypeName: string;
    clProdTypeid: number;
  };
};

export type ClientType = {
  id: number;
  name: string;
  code: string;
  clEcoGrpId: number;
  clSecId: number;
  clSubSecId: number;
  clBusSegId: number;
  clRating: string;
  clCountryId: number;
  clClientIsInsuranceFlg: boolean;
  clCountry: {
    clCountryId: number;
    name: string;
    code: string;
    clCountryFCRating: string;
    clCountryLCRating: string;
    clSIRatingTypeId: number;
    clTransOrgRatingTypeId: number;
    id: number;
    clSIRatingType: string;
    clTransOrgRatingType: string;
  };
  clEcoGrp: {
    clEcoGrpId: number;
    clEcoGrpTypeId: number;
    name: string;
    code: string;
    clEcoGrpDesc: string;
    id: number;
    clEconomicGroupType: string;
  };
  clSector: {
    clSecId: number;
    name: string;
    code: string;
    clEcoGrpTypeId: number;
    clSecDesc: string;
    id: number;
    clEcoGrpType: string;
  };
  clSubSector: {
    clSubSecId: number;
    clSubSecName: string;
    clSubSecCode: string;
    clSecId: number;
    clSubSecDesc: string;
  };
  clBusinessSegment: {
    clBusSegId: number;
    name: string;
    code: string;
    clBusSegDesc: string;
    id: number;
  };
};

export type SectorType = {
  clSecId: number;
  name: string;
  code: string;
  clEcoGrpTypeId: number;
  clSecDesc: string;
  id: number;
  clEcoGrpType: {
    clEcoGrpTypeId: number;
    clEcoGrpTypeName: string;
    clEcoGrpTypeCode: string;
    clEcoGrpTypeIsActiveFlg: boolean;
  };
};
