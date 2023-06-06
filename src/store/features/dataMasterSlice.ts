import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import dayjs from "dayjs";

type DataMasterState = {
  selectedMaster: number;
  countries: [];
  sectors: [];
  clients: [];
  products: [];
};

// Define the initial state using that type
const initialState: DataMasterState = {
  selectedMaster: 0,
  countries: [],
  sectors: [],
  clients: [],
  products: [],
};

export const dataMasterSlice = createSlice({
  name: "dataMaster",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setselectedMaster: (
      state,
      action: PayloadAction<{ selectedMaster: number }>
    ) => {
      state.selectedMaster = action.payload.selectedMaster;
    },
    setCountries: (state, action: PayloadAction<{ countries: [] }>) => {
      state.countries = action.payload.countries;
    },
    setSectors: (state, action: PayloadAction<{ sectors: [] }>) => {
      state.sectors = action.payload.sectors;
    },
    setClients: (state, action: PayloadAction<{ clients: [] }>) => {
      state.clients = action.payload.clients;
    },
    setProducts: (state, action: PayloadAction<{ products: [] }>) => {
      state.products = action.payload.products;
    },
  },
});

export const {
  setselectedMaster,
  setCountries,
  setSectors,
  setClients,
  setProducts,
} = dataMasterSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectDataMaster = (state: RootState) => state.dataMaster;

export default dataMasterSlice.reducer;
