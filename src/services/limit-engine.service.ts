import axios from "axios";
import { LIMIT_ENGINE_URL } from "./constants";

export const getlimitTypes = (limitGroupId: number) => {
  const url = LIMIT_ENGINE_URL + `/api/limitTypes?limitGroupId=${limitGroupId}`;

  return axios.get(url, {
    headers: {
      "Content-Type": "application/json",
      "Ocp-Apim-Subscription-Key": "d399c673a5ef4cdba4f35b7ec42a5f5a",
      "Ocp-Apim-Trace": "True",
    },
  });
};

export const getDataMaster = (type: string) => {
  const url = LIMIT_ENGINE_URL + `/api/dataMaster/${type}`;

  return axios.get(url, {
    headers: {
      "Content-Type": "application/json",
      "Ocp-Apim-Subscription-Key": "d399c673a5ef4cdba4f35b7ec42a5f5a",
      "Ocp-Apim-Trace": "True",
    },
  });
};

export const getLimitMasterDetails = (type: string) => {
  const url = LIMIT_ENGINE_URL + `/api/limitMasterDetails/${type}`;

  return axios.get(url, {
    headers: {
      "Content-Type": "application/json",
      "Ocp-Apim-Subscription-Key": "d399c673a5ef4cdba4f35b7ec42a5f5a",
      "Ocp-Apim-Trace": "True",
    },
  });
};

export const getSiRatings = () => {
  const url = LIMIT_ENGINE_URL + "/api/siratings";

  return axios.get(url, {
    headers: {
      "Content-Type": "application/json",
      "Ocp-Apim-Subscription-Key": "d399c673a5ef4cdba4f35b7ec42a5f5a",
      "Ocp-Apim-Trace": "True",
    },
  });
};

export type BusinessSegmentPayload = {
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
};

export const addBusinessSegment = (payload: BusinessSegmentPayload) => {
  return axios.post(
    LIMIT_ENGINE_URL + "/api/limitMaster/businessSegments",
    JSON.stringify(payload),
    {
      headers: {
        "Content-Type": "application/json",
        "Ocp-Apim-Subscription-Key": "d399c673a5ef4cdba4f35b7ec42a5f5a",
        "Ocp-Apim-Trace": "True",
      },
    }
  );
};
