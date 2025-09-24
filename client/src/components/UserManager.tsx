import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { User } from '../utils/type';
import { addUser, deleteUser } from '../store/slices/userSlice';

export default function UserManager() {
    const [user, setUser] = useState<User>({
        id: Math.floor(Math.random() * 99999),
        name: ""
    })
    const dispatch = useDispatch()
     const result: any = useSelector((data: any) => {
        console.log(data);
        
        return data.user.users
     })

     const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        setUser ({...user,name:e.target.value})
     }

     const handleClick = () => {
        console.log("user", user);
        dispatch(addUser(user))
     } 

     const handleDelete = (id: number) => {
        console.log("user", id);
        
        dispatch(deleteUser(id))
     }

  return (
    <div>
        <input type='text' onChange={handleChange}/>
        <button onClick = {handleClick}>Add user</button>
     {result.map((item: User, index: number) => {
        return (
            <p key={item.id}>{item.name} <button onClick={()=>handleDelete(item.id)}>delete</button></p> 
        )
     })}
    </div>
  )
}
