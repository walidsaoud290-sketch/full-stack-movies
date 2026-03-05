import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePostFetch } from '../../../Formulaires/Fetching_backend';

const Logout = () => {
    const navigate = useNavigate();
    useEffect(()=>{
        const logout = async()=>{
            const token = localStorage.getItem("token")
            if(token){
                try {
                    await usePostFetch('logout',{},{
                        headears:{
                            Authorization:'Baerer '+token
                        }
                    })
                } catch (error) {
                    console.log("error logout :"+error)
                    
                }
            }
            localStorage.removeItem("token")
            navigate("/")
        }
        logout();

    },[])
  return (
<></>
  );
}

export default Logout