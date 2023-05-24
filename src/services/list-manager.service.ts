import axios from 'axios';
import { LIMIT_MANAGER_URL } from './constants';


export const getBasicChecksList = (runDate:string) => {
    const url = LIMIT_MANAGER_URL + `/api/basicChecksList?runDate=${runDate}`
    return axios.get(url)
}


export const getBasicCheck = (limit: string, runDate: string) => {
    const url = LIMIT_MANAGER_URL + `/api/basicChecks/${limit}?runDate=${runDate}`
    return axios.get(url)
}
