import { createSlice } from "@reduxjs/toolkit";

const Ex03 = createSlice({
    name:"lightAndDark",
    initialState: false,

    reducers:{
        changeBackGround:(state)=>{
            return !state
        }
    }
})

export const {changeBackGround} = Ex03.actions

export default Ex03.reducer