import React from "react"
import frameImage from "../assets/frame.png"
import SignUpForm from "./SignUpForm";
import LoginForm from "./LoginForm";
import { FcGoogle } from "react-icons/fc";



function Template({title,desc1,desc2,image,formType,setLoggedIn}){
     
        return (
            <div className="flex  justify-between w-11/12 max-w-[1160px] py-12 mx-auto gap-x-30 gap-y-0">
               <div className=" text-left w-11/12 max-w-[450px]">
                 <h1 className="font-semibold text-[1.875rem] leading-[2.375rem] text-left" style={{ color: '#F5F5F7' }}>{title}</h1>
                <p className="text-[1.125rem] leading[1.625rem] mt-4">
                        <span style={{ color: '#E6E6E6' }}>{desc1}</span>
                        <br></br>
                        <span className="text-blue-100 italic">{desc2}</span>
                </p> 
            {
             (formType ==="signup"  ?
              (<SignUpForm setLoggedIn={setLoggedIn}></SignUpForm>):(<LoginForm setLoggedIn={setLoggedIn}></LoginForm>)) }

              <div className="flex w-full items-center my-4 gap-x-2">
                  <div className=" w-full h-[2px] mt-6" style={{backgroundColor:'#121212'}}></div>
                  <p className="h-[1px] font-medium leading[1.375rpm]">OR</p>
                  <div className=" w-full h-[2px] mt-6" style={{backgroundColor:'#121212'}}></div>
              </div>

              
                  <button className="w-full flex justify-center items-center rounded-[8px] font-medium
                  border px-[12px] py-[8px] gap-x-2 mt-6" style={{backgroundColor:' #060B28',border:'#0B0C10'}}>
                     <FcGoogle/>
                     <p className="text-white">Sign Up with Google</p>
                   </button>
             

            </div>

            <div className="relative w-11/12 max-w-[450px]">
              
                 <img src={frameImage} alt="frameImage"
                    width={558} height={504} loading="lazy"
                    
                 ></img>

                  <img src={image} alt="student"
                    width={558} height={490} loading="lazy"
                    className="absolute -top-4 right-4"
                 ></img>

            </div>

            </div>
        );
       

}

export default Template;