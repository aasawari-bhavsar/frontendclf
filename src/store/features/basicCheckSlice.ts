import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import * as dayjs from "dayjs";

interface BasicCheckState {
  selectedDate: string;
  totalAlert: number;
  totalBreach: number;
  totalChecks: number;
  totalPassed: number;
}

interface SetDateState {
  selectedDate: string;
}

interface SetStatsState {
  totalAlert: number;
  totalBreach: number;
  totalChecks: number;
  totalPassed: number;
}

// Define the initial state using that type
const initialState: BasicCheckState = {
  selectedDate: dayjs().format("YYYY-MM-DD"),
  totalAlert: 0,
  totalBreach: 0,
  totalChecks: 0,
  totalPassed: 0
};

export const basicCheckSlice = createSlice({
  name: "basicCheck",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setSelectedDate: (state, action: PayloadAction<SetDateState>) => {
      state.selectedDate = action.payload.selectedDate;
    },
    setStats: (state, action: PayloadAction<SetStatsState>) => {
      state.totalAlert = action.payload.totalAlert;
      state.totalBreach = action.payload.totalBreach;
      state.totalChecks = action.payload.totalChecks;
      state.totalPassed = action.payload.totalPassed;
    },
  },
});

export const { setSelectedDate, setStats } = basicCheckSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectBasicCheck = (state: RootState) => state.basicCheck;

export default basicCheckSlice.reducer;
