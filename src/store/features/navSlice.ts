import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";

interface NavState {
  selected: string;
  header: string;
  subheader: string;
  isOpen: boolean;
}


interface HeaderState {
  selected: string;
  header: string;
  subheader: string;
}

interface NavChangeState {
  isOpen: boolean;
}

// Define the initial state using that type
const initialState: NavState = {
  selected: "home",
  header: "Home",
  subheader: "",
  isOpen: true
};


export const navSlice = createSlice({
  name: "nav",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setHeader: (state, action: PayloadAction<HeaderState>) => {
      state.selected = action.payload.selected;
      state.header = action.payload.header;
      state.subheader = action.payload.subheader;
    },
    setNavOpen: (state, action: PayloadAction<NavChangeState>) => {
      state.isOpen = action.payload.isOpen;
    },
  },
});

export const { setHeader, setNavOpen } = navSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectNav = (state: RootState) => state.nav;

export default navSlice.reducer;
