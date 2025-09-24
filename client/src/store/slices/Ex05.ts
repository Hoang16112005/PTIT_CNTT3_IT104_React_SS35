import { createSlice } from "@reduxjs/toolkit";

const Ex05 = createSlice({
    name:"ShowAndHide",
    initialState:true,

    reducers:{
        changeMenu:(state)=>{
            return !state
        }
    }
})

export const {changeMenu} = Ex05.actions

export default Ex05.reducer