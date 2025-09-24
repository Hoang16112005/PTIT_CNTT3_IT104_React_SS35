import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { numberRandom } from '../store/slices/Ex02';

export default function Ex2() {
    const result = useSelector((data:any)=>{
        console.log("ex02", data);
        return data.bai2
    })

    const dispatch = useDispatch()

    const handleRandom=()=>{
        const lengthArr = Math.floor(Math.random()*10)+1
        dispatch(numberRandom(lengthArr))
    }

    return (
        <div>
            <p><b>List number: [{result.toString()}]</b></p>
            <button onClick={handleRandom}>Random number</button>
        </div>
    )
}
