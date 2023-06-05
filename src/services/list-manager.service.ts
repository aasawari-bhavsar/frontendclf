import axios from "axios";
import { LIMIT_MANAGER_URL } from "./constants";

export const getBasicChecksList = (runDate: string) => {
  const url = LIMIT_MANAGER_URL + `/api/basicChecksList?runDate=${runDate}`;
  return axios.get(url, {
    headers: {
      "Content-Type": "application/json",
      "Ocp-Apim-Subscription-Key": "d399c673a5ef4cdba4f35b7ec42a5f5a",
      "Ocp-Apim-Trace": "True",
    },
  });
};

export const getBasicCheck = (limit: string, runDate: string) => {
  const url =
    LIMIT_MANAGER_URL + `/api/basicChecks/${limit}?runDate=${runDate}`;
  return axios.get(url, {
    headers: {
      "Content-Type": "application/json",
      "Ocp-Apim-Subscription-Key": "d399c673a5ef4cdba4f35b7ec42a5f5a",
      "Ocp-Apim-Trace": "True",
    },
  });
};
