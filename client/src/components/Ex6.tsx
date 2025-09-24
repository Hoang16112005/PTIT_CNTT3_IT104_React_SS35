import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeLanguage } from '../store/slices/Ex06';

export default function Ex6() {
    const result = useSelector((data: any) => {
        return data.bai6
    })
    const dispatch = useDispatch();

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch(changeLanguage(e.target.value));
    }
    return (
        <div>
            <select name="" id="" onChange={handleChange}>
                <option value="vietnam">Vietnamese</option>
                <option value="english">English</option>
            </select>
            <p>{result === "vietnam" ? "Học viện Rikkei" : "Rikkei Academy"}</p>
        </div>
    )
}
