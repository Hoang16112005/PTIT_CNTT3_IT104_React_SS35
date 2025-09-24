import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeBackGround } from '../store/slices/Ex03'

export default function Ex3() {
    const result = useSelector((data: any) => {
        return data.bai3
    })

    const dispatch = useDispatch()

    const handleChange = () => {
        dispatch(changeBackGround())
    }

    return (
        <div style={{
            width: "500px",
            height: "250px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: result ? "black" : "white"
        }}>
            <button onClick={handleChange}>{result ? "Dark" : "Light"}</button>
        </div>
    )
}
