import { createSlice } from "@reduxjs/toolkit";

const Ex02 = createSlice({
    name: "randomNumber",
    initialState:[] as number[],

    reducers: {
        numberRandom: (state, action) => {
            const newArr: number[]=[]
            for (let i = 0; i < action.payload; i++) {
                newArr.push(Math.floor(Math.random() * 100)+1);
            }
            return newArr
        }
    }
})

export const { numberRandom } = Ex02.actions

export default Ex02.reducer