import React from "react";
import { IoEyeOffSharp } from "react-icons/io5";
import { IoEyeSharp } from "react-icons/io5";
import {useState} from "react";
import { Link } from "react-router-dom";
import {useNavigate} from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';

function LoginForm({setLoggedIn}){

      const navigate = useNavigate();

       
     const [formData,setFormData] = useState({

        email:"",password:"",
     })

     const [showPassword,setShowPassword] = useState(false);

     function changeHandler(event){
            setFormData((prevData) =>(

                {
                         ...prevData,
                        [event.target.name]:event.target.value
                }
               
            ))

     }

     function submitHandler(event){
          event.preventDefault();
         setLoggedIn(true);
         toast.success("Sign Successfully");

          const accountData = {
            ...formData
           }

         

          console.log("printing finalaccount data");
          console.log(accountData);

         navigate("/dashboard");
     }
      
    return (
      
        <form onSubmit={submitHandler} className="flex flex-col w-full gap-y-4 mt-6">
            <br></br>
            
            <label className="w-full">

                 <p className="text-white text-xl mb-1 leading-[1.375]">Email Address <sup className="text-pink-200">*</sup></p>
                <input required
                type="email"
                value ={formData.email}   onChange={changeHandler} placeholder="Enter Email Id" name="email" style={{backgroundColor:'#1B1B1D', color: "#F5F5F5"}}
                  className="rounded-[0.5rem] w-full p-[12px] text-xl"></input>

            </label>
            
            <br></br>

              <label className="w-full relative"> 
                    <p  className="text-white text-xl mb-1 leading-[1.375]"> Password <sup className="text-pink-200">*</sup></p>
                    <input required
                    type={showPassword ? ("text"):("password")}
                    value ={formData.password}   onChange={changeHandler} placeholder="Enter Password" name="password"
                    style={{backgroundColor:'#1B1B1D', color: "#F5F5F5"}}
                  className="rounded-[0.5rem] w-full p-[12px] text-xl"></input>

                    <span 
                    className="absolute right-3 top-[50px] cursor-pointer text-white" onClick={ () =>setShowPassword((prev) => !prev)}
                          
                    >
                        {showPassword ? (<IoEyeSharp fontSize={24} fill='#AFB2bF' />) : (<IoEyeOffSharp fontSize={24} fill='#AFB2bF' />)}
                    </span>

                    <Link to="#">
                    <p className="text-end text-xs mt-1 text-blue-100">Forgot Password </p>
                    </Link>
                


            </label>

              <button className="bg-yellow-500 rounded-[50px] text-black h-[40px] mt-10">
                SignIn
              </button>
        </form>
    );
}

export default LoginForm;