import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";

interface NavState {
  selected: string;
  header: string;
  subheader: string;
}

// Define the initial state using that type
const initialState: NavState = {
  selected: "home",
  header: "Home",
  subheader: "",
};

export const navSlice = createSlice({
  name: "nav",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setHeader: (state, action: PayloadAction<NavState>) => {
      state.selected = action.payload.selected;
      state.header = action.payload.header;
      state.subheader = action.payload.subheader;
    },
  },
});

export const { setHeader } = navSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectNav = (state: RootState) => state.nav;

export default navSlice.reducer;
