import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import * as dayjs from "dayjs";
import { LimitNamesData } from "../../pages/LimitMasters/types";
import type { RootState } from "../store";

type LimitMasterState = {
  selectedTab: number;
  limitName: string;
  limitType: string;
  limitValue: string;
  limitNames: LimitNamesData[];
  startDate: string;
  endDate: string;
  endDateDisabled: boolean;
  isActive: boolean;
  baseLimit: boolean;
  tempLimit: boolean;
};

// Define the initial state using that type
const initialState: LimitMasterState = {
  selectedTab: 0,
  limitName: "",
  limitType: "",
  limitValue: "",
  limitNames: [],
  startDate: dayjs().format("YYYY-MM-DD"),
  endDate: dayjs().format("YYYY-MM-DD"),
  endDateDisabled: true,
  isActive: true,
  baseLimit: true,
  tempLimit: false,
};

export const limitMasterSlice = createSlice({
  name: "limitMaster",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setSelectedTab: (state, action: PayloadAction<{ selectedTab: number }>) => {
      state.selectedTab = action.payload.selectedTab;
    },
    setLimitName: (state, action: PayloadAction<{ limitName: string }>) => {
      state.limitName = action.payload.limitName;
    },
    setLimitType: (state, action: PayloadAction<{ limitType: string }>) => {
      state.limitType = action.payload.limitType;
    },
    setLimitValue: (state, action: PayloadAction<{ limitValue: string }>) => {
      state.limitValue = action.payload.limitValue;
    },
    setIsActive: (state, action: PayloadAction<{ isActive: boolean }>) => {
      state.isActive = action.payload.isActive;
    },
    setBaseLimit: (state, action: PayloadAction<{ value: boolean }>) => {
      state.baseLimit = action.payload.value;
      state.tempLimit = !action.payload.value;
      state.endDateDisabled = action.payload.value === true;
    },
    setTempLimit: (state, action: PayloadAction<{ value: boolean }>) => {
      state.tempLimit = action.payload.value;
      state.baseLimit = !action.payload.value;
      state.endDateDisabled = action.payload.value === false;
    },
    setStartDate: (state, action: PayloadAction<{ startDate: string }>) => {
      state.startDate = action.payload.startDate;
    },
    setEndDate: (state, action: PayloadAction<{ endDate: string }>) => {
      state.endDate = action.payload.endDate;
    },
    setLimitNames: (
      state,
      action: PayloadAction<{ limitNames: LimitNamesData[] }>
    ) => {
      state.limitNames = action.payload.limitNames;
    },
    resetAddLimitMaster: (state) => {
      state.limitName = "";
      state.limitType = "";
      state.limitValue = "";
      state.limitNames = [];
      state.startDate = dayjs().format("YYYY-MM-DD");
      state.endDate = dayjs().format("YYYY-MM-DD");
      state.endDateDisabled = true;
      state.isActive = true;
      state.baseLimit = true;
      state.tempLimit = false;
    },
  },
});

export const {
  setSelectedTab,
  setStartDate,
  setEndDate,
  setLimitName,
  setLimitType,
  setBaseLimit,
  setTempLimit,
  setIsActive,
  setLimitNames,
  resetAddLimitMaster,
  setLimitValue,
} = limitMasterSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectLimitMaster = (state: RootState) => state.limitMaster;

export default limitMasterSlice.reducer;
