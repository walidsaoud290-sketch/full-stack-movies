import React, { useContext, useEffect, useReducer, useRef, useState } from 'react'
import './Forget.css'
import Stepper, { Step } from './Stepper/Stepper';
import { formReducer, initialValues } from './ReducerForget';
import { context } from '../../App';
import { usePostFetch } from '../Fetching_backend';

const Forget = () => {
  const [step,setStep] = useState(1);
  const [formValues,dispatch] = useReducer(formReducer,initialValues);
  const {errors,setErrors} = useContext(context);
  const validateStep1 =async () => {
    try {
      const api = await usePostFetch('/verifyEmail',{email:formValues.email});
      const data = api.data;
      if(data.status){
          return true;
      }else{
        setErrors({message_email:data.message_email})
        return false;
      }

    } catch (error) {
      if(error.response){
        setErrors(error.response.data.errors)
      }
      console.log("error catch step 1:"+error)
    }
  } 

  const validateStep2 = async() => {
    try{
    const api = await usePostFetch('/verifyCode',{code:formValues.code,email:formValues.email});
      const data = api.data;
      if(data.status){
          setErrors({})
          return true;
      }else{
        setErrors(prev=>({...prev,message_code:data.message_code}))
        return false;
      }

    } catch (error) {
      if(error.response){
        setErrors(error.response.data.errors)
      }
      console.log("error catch step 2:"+error)
      return false;
    }
  } 

  const validateStep3 = async()=>{
    try{
    const api = await usePostFetch("/verifyPassword",{
      password:formValues.password,
      password_confirmation:formValues.confirm_password,
      email:formValues.email
    });
    const data = api.data;
    console.log(data);
    if(data.status){
        setErrors({})
          return true;
    }

    } catch (error) {
      if(error.response){
        setErrors(error.response.data.errors)
      }
      
      console.log("error catch step 3:"+error)
      return false;
    }
  }

useEffect(()=>{
  setErrors({});
},[])
  

  return (
<>
<div>
 <Stepper
  initialStep={1}
  validateStep1={validateStep1}
  validateStep2={validateStep2}
  validateStep3={validateStep3}
>
  <Step>
    <h2>Mot de passe oublié</h2>
    <input type="email" onChange={e=>dispatch({type:"email_value",payload:e.target.value})}  name='email' className='form-control' placeholder="Email" /> <br />
    {errors?.email && <p className='text-danger'> {errors.email} </p>}
    {errors?.message_email && <p className='text-danger'> {errors.message_email} </p>}
  </Step>

  <Step>
    <h2>Vérification du code</h2>
    <input type="text" onChange={e=>dispatch({type:"code_value",payload:e.target.value})} name='code' className='form-control' placeholder="Code OTP" />
    {errors?.code && <p className='text-danger'> {errors.code} </p>}
    {errors?.message_code && <p className='text-danger'> {errors.message_code} </p>}
  </Step>

  <Step>
    <h2>Nouveau mot de passe</h2>
    <input type="password" onChange={e=>dispatch({type:"password_value",payload:e.target.value})} name='password' className='form-control' placeholder="Nouveau mot de passe" />
    <input type="password" onChange={e=>dispatch({type:"confirm_password_value",payload:e.target.value})} name='confirm_password' className='form-control' placeholder="Confirmer mot de passe" />
    {errors?.password && <p className='text-danger'> {errors.password} </p>}
  </Step>

</Stepper>

</div>
   
</>
  )
}

export default Forget