import React, { useContext, useEffect, useReducer, useRef, useState } from 'react'
import './SignUp.css';
import { Link, useNavigate } from 'react-router-dom';
import { context } from '../../App';
import { usePostFetch } from '../Fetching_backend';
import { formReducer, initialValue } from './reducer_signUp';

const SignUp = () => {
  const navigate = useNavigate()
 const {errors,setErrors,setToken,token} = useContext(context);
  const [formValues,dispatch] = useReducer(formReducer,initialValue);

 const handleSubmit = async(e)=>{
  e.preventDefault();
  try {
    const api = await usePostFetch('/register',{
      name:formValues.name,
      email:formValues.email,
      password:formValues.password,
      token:token
    });
    const data= api.data
    console.log(data)

    if(data.status){
      localStorage.setItem("token",data.token);
      setToken(data.token);
      navigate('/movies/home');
    }

  } catch (error) {
    if(error.response){
      setErrors(error.response.data.errors)
    }
    console.log("error signUp : "+error)
  }
 }
 useEffect(()=>{
         setErrors({})
     },[])

  return (
    <div className="ctn">
<form className="form" onSubmit={handleSubmit}>
  <div className="flex-column">
    <label>Name </label>
  </div>
  <div className="inputForm">
    <svg
      height="60"
      viewBox="0 -9 32 32"
      width="40"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Layer_3" data-name="Layer 3">
        <path
          d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zM11 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1zm2 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1z"
        ></path>
      </g>
    </svg>
    <input type="text" onChange={e=>dispatch({type:"name_value",payload:e.target.value})}  className="input" name="name" placeholder="Enter your Name" />
  </div>
{errors?.name && <p className='text-danger'> {errors.name} </p>}

  <div className="flex-column">
    <label>Email </label>
  </div>
  <div className="inputForm">
    <svg
      height="20"
      viewBox="0 0 32 32"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Layer_3" data-name="Layer 3">
        <path
          d="m30.853 13.87a15 15 0 0 0 -29.729 4.082 15.1 15.1 0 0 0 12.876 12.918 15.6 15.6 0 0 0 2.016.13 14.85 14.85 0 0 0 7.715-2.145 1 1 0 1 0 -1.031-1.711 13.007 13.007 0 1 1 5.458-6.529 2.149 2.149 0 0 1 -4.158-.759v-10.856a1 1 0 0 0 -2 0v1.726a8 8 0 1 0 .2 10.325 4.135 4.135 0 0 0 7.83.274 15.2 15.2 0 0 0 .823-7.455zm-14.853 8.13a6 6 0 1 1 6-6 6.006 6.006 0 0 1 -6 6z"
        ></path>
      </g>
    </svg>
    <input type="email" onChange={e=>dispatch({type:"email_value",payload:e.target.value})}  name="email" className="input" placeholder="Enter your Email" />
  </div>
{errors?.email && <p className='text-danger'> {errors.email} </p>}
  <div className="flex-column">
    <label>Password </label>
  </div>
  <div className="inputForm">
    <svg
      height="20"
      viewBox="-64 0 512 512"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m336 512h-288c-26.453125 0-48-21.523438-48-48v-224c0-26.476562 21.546875-48 48-48h288c26.453125 0 48 21.523438 48 48v224c0 26.476562-21.546875 48-48 48zm-288-288c-8.8125 0-16 7.167969-16 16v224c0 8.832031 7.1875 16 16 16h288c8.8125 0 16-7.167969 16-16v-224c0-8.832031-7.1875-16-16-16zm0 0"
      ></path>
      <path
        d="m304 224c-8.832031 0-16-7.167969-16-16v-80c0-52.929688-43.070312-96-96-96s-96 43.070312-96 96v80c0 8.832031-7.167969 16-16 16s-16-7.167969-16-16v-80c0-70.59375 57.40625-128 128-128s128 57.40625 128 128v80c0 8.832031-7.167969 16-16 16zm0 0"
      ></path>
    </svg>
    <input  type="password" onChange={e=>dispatch({type:"password_value",payload:e.target.value})} name="password" className="input" placeholder="Enter your Password" />
  </div>
  {errors?.password && <p className='text-danger'> {errors.password} </p>}

  <button className="button-submit" >Sign Up</button>

 
  <p className="p">Already have a account? <Link className="span" to="/LogIn">login</Link></p>
<div className="flex-row">
  <Link to="#" className="btn2 google">
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
    Google
  </Link>
  <Link to="#" className="btn2 apple">
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.31-2.33 1.05-3.11z"/>
    </svg>
    Apple
  </Link>
</div>
</form>
    </div>
     

    
  )
}

export default SignUp