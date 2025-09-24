import { createSlice } from "@reduxjs/toolkit";

const Ex04 = createSlice({
    name:"data",
    initialState: false,

    reducers:{
        changeTheme:(state)=>{
            return !state
        }
    }
})

export const {changeTheme} = Ex04.actions

export default Ex04.reducer