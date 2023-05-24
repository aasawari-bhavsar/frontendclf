import axios from "axios";
import { LIMIT_ENGINE_URL } from "./constants";

export const getlimitTypes = (limitGroupId: number) => {
  const url = LIMIT_ENGINE_URL + `/api/limitTypes?limitGroupId=${limitGroupId}`;

  return axios.get(url);
};

export const getDataMaster = (type: string) => {
  const url = LIMIT_ENGINE_URL + `/api/dataMaster/${type}`;

  return axios.get(url);
};

export const getLimitMasterDetails = (type: string) => {
  const url = LIMIT_ENGINE_URL + `/api/limitMasterDetails/${type}`;

  return axios.get(url);
};

export interface businessSegmentPayload {
  limitTypeId: number;
  limitTypeParameter: number;
  limitValue: number;
  businessSegment: number;
  EffectiveFromDate: string;
  EffectiveTillDate?: string | null;
  businessSegmentSpecificRule?: string | null;
  userId: number;
  isActive: number;
  isBaseLimit: number;
  isTempLimit?: number;
}

export const addBusinessSegment = (payload: businessSegmentPayload) => {
  return axios.post(
    LIMIT_ENGINE_URL + "/api/limitMaster/businessSegments",
    JSON.stringify(payload)
  );
};
