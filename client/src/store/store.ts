import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./slices/userSlice"
import Ex01 from "./slices/Ex01"
import Ex02 from "./slices/Ex02"
import Ex03 from "./slices/Ex03"
import Ex04 from "./slices/Ex04"
import Ex05 from "./slices/Ex05"
import Ex06 from "./slices/Ex06"

export const store = configureStore  (
    {
    reducer: {
        user: userSlice,
        number: Ex01,
        bai2:Ex02,
        bai3:Ex03,
        bai4:Ex04,
        bai5:Ex05,
        bai6:Ex06,
    },
}
)