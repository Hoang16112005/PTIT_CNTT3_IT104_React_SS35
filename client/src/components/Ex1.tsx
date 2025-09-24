import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrease, increase, reset } from '../store/slices/Ex01'

export default function Ex1() {
    const [count, setCount] = useState(1)
    const dispatch = useDispatch()
    const result: any = useSelector((data: any) => {
        return data.number.number

    })

    const handleIncrease = () => {
        console.log("number", count);
        dispatch(increase(count))
    }

    const handleDecrease = () => {
        console.log("number", count);
        dispatch(decrease(count))
    }

    const handleReset = () => {
        console.log("number", count);
        dispatch(reset())
    }
  return (
    <div>
      <h3>Count: {result}</h3>
      <button onClick={handleIncrease}>Increase</button> <button onClick={handleDecrease}>Decrease</button> <button onClick={handleReset}>Reset</button>
    </div>
  )
}
