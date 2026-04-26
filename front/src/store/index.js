import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import { productreducer } from "./productSlice";
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    product: productreducer
  }
});