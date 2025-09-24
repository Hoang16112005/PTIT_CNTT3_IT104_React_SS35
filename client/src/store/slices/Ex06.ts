import { createSlice } from "@reduxjs/toolkit";

const Ex06 = createSlice({
    name:"Language",
    initialState:"vietnam",

    reducers:{
        changeLanguage:(state,action)=>{
            return action.payload
        }
    }
})

export const {changeLanguage} = Ex06.actions

export default Ex06.reducer