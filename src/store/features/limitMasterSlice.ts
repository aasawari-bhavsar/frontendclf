import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";

type LimitMasterState = {
  selectedTab: number;
};

// Define the initial state using that type
const initialState: LimitMasterState = {
  selectedTab: 0,
};

export const limitMasterSlice = createSlice({
  name: "limitMaster",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setSelectedTab: (state, action: PayloadAction<LimitMasterState>) => {
      state.selectedTab = action.payload.selectedTab;
    },
  },
});

export const { setSelectedTab } = limitMasterSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectLimitMaster = (state: RootState) => state.limitMaster;

export default limitMasterSlice.reducer;
