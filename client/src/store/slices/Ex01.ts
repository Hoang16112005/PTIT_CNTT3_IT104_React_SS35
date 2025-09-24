import { createSlice } from "@reduxjs/toolkit";

const countSlice = createSlice({
    name: "count",
    initialState: {
        number: 0,
    },
    reducers: {
        increase: (state, action) => {
            state.number += action.payload
        },
        decrease: (state, action) => {
            state.number -= action.payload
        },
        reset: (state) => {
            state.number = 0
        }
    }
});

export const {increase, decrease, reset} = countSlice.actions

export default countSlice.reducer