export type CountriesType = {
  clCountryId: number;
  clCountryName: string;
  clCountryIsoCode: string;
  clCountryFCRating: string;
  clCountryLCRating: string;
  clSIRatingTypeId: number;
  clTransOrgRatingTypeId: number;
  clSIRatingType: string;
  clTransOrgRatingType: string;
  cl_Client: [];
  cl_CountryDateWiseEC: [];
  cl_CountryLimit: [];
};

export type ProductType = {
  clProdid: number;
  clProdName: string;
  clProdCode: string;
  clProdTypeId: number;
  clProdCategory: string;
  clProdDesc: string;
  clProdType: string;
  cl_ProductDateWiseEC: [];
  cl_ProductLimit: [];
};

export type ClientType = {
  clClientId: number;
  clClientName: string;
  clClientCode: string;
  clEcoGrpId: number;
  clSecId: number;
  clSubSecId: number;
  clBusSegId: number;
  clRating: string;
  clCountryId: string;
  clClientIsInsuranceFlg: boolean;
  clBusSeg: string;
  clCountry: string;
  clEcoGrp: string;
  clSec: string;
  clSubSec: string;
  cl_ClientDateWiseEC: [];
  cl_ClientLimit: [];
  cl_MapClientESGScore: [];
  cl_ProductDateWiseEC: [];
  cl_ProductLimit: [];
};
