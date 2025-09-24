import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [
        {
            id:1,
            name: "Hoàng"
        }, 
        {
            id:2,
            name: "Hoà"
        }
    ]
  },
  reducers: {
    addUser: (state, action) => {
      console.log("Action", action);
      state.users.push(action.payload)
      
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((d)=> d.id !== action.payload)
    },
  },
});


export const {addUser, deleteUser} = userSlice.actions

export default userSlice.reducer