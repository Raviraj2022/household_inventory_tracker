import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./slices/authSlices"
import itemReducer from "./slices/itemSlice"
import houseHoldReducer from "./slices/householdSlice"
export const store = configureStore({
    reducer:{
          auth: authReducer,
          items: itemReducer,
          household: houseHoldReducer
    }
})