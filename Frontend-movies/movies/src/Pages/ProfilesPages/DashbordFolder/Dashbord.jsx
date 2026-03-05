import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useGetFetch, useGetFetchUsers} from '../../../Formulaires/Fetching_backend';
import { context } from '../../../App';
import './Dashbord.css'
const Dashbord = () => {
    const [users,setUsers] = useState([]);
    const {errors,setErrors} = useContext(context);

    const fetchUsers = async()=>{
        try {
            const api = await useGetFetchUsers("/users");   
            console.log(api);
            setUsers(api);
        } catch (error) {
            if(error.response){
                setErrors({message_middleware:error.response.data.message})
            }
            console.log("error fetching users :"+error.response.data.message);
        }
    }
    useEffect(()=>{
        fetchUsers();
        console.log(users)
    },[])
  return (
    <div>
        {errors.message_middleware ? <p className='text-danger text-center my-5'>{errors.message_middleware}</p>:
        <>
                <h1>All users </h1>
        <table className='table table-dark table-striped-columns custom-table' >
            <tr>
                <th>id</th>
                <th>name</th>
                <th>email</th>
                <th>created_at</th>
                <th>updated_at</th>
            </tr>

                {users.map(user=>{
                    return(
                        <tr key={user.id} >
                            <td>{user.id}</td>
                            <td> {user.name} </td>
                            <td> {user.email} </td>
                            <td> {user.created_at} </td>
                            <td> {user.updated_at} </td>
                        </tr>
                    )
                })}

        </table>

        </>
        }
        

    </div>
  )
}

export default Dashbord