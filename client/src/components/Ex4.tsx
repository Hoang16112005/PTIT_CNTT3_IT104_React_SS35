import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeTheme } from '../store/slices/Ex04'

export default function Ex4() {
    const result = useSelector((data: any) => {
        return data.bai4
    })

    const dispatch = useDispatch()

    const handleChange = () => {
        dispatch(changeTheme())
    }

    return (
        <div>
            <button onClick={handleChange}>{result ? "List mode" : "Grid mode"}</button>
            <br />
            <br />
            <div style={{ display: "flex", flexDirection: result ? "row" : "column", gap: result ? "20px" : "none" }}>
                <div style={{ backgroundColor: "#ef4444", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "10px", width: result ? "50px" : "100%", height: result ? "30px" : "100%" }}>
                    <p>1</p>
                </div>
                <div style={{ backgroundColor: "#ef4444", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "10px", width: result ? "50px" : "100%", height: result ? "30px" : "100%" }}>
                    <p>2</p>
                </div>
                <div style={{ backgroundColor: "#ef4444", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "10px", width: result ? "50px" : "100%", height: result ? "30px" : "100%" }}>
                    <p>3</p>
                </div>
                <div style={{ backgroundColor: "#ef4444", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "10px", width: result ? "50px" : "100%", height: result ? "30px" : "100%" }}>
                    <p>4</p>
                </div>
            </div>
        </div>
    )
}
