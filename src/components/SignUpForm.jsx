import React, { useState } from "react";
import { IoEyeOffSharp, IoEyeSharp } from "react-icons/io5";
import { toast } from 'react-toastify';
import {useNavigate} from 'react-router-dom';

function SignUpForm() {

    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [accountType,setAccountType] = useState("student")

  function changeHandler(event) {
    setFormData(prevData => ({
      ...prevData,
      [event.target.name]: event.target.value
    }));
  }

  function submitHandler(event) {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // You can send formData to API or handle it further here
    toast.success("Account created successfully!");
    console.log("Form submitted:", formData);


    const accountData = {
       ...formData
    }

    const finalData ={
        ...accountData,
        accountType
    }

    console.log("printing finalaccount data");
    console.log(finalData);

    navigate("/dashboard");
  }

  return (
    <div>
      {/* Student / Instructor Tabs */}
      <div className="flex flex-row p-1 gap-x-1 my-6 rounded-full max-w-max" style={{backgroundColor:'#080808'}}>
          <button
        className={`${
          accountType === "student"
            ? "bg-[#1B1B1D] text-white"
            : "bg-transparent text-gray-400"
        } py-2 px-5 rounded-full transition-all duration-200`}
        onClick={() => setAccountType("student")}
         >
          Student
      </button>

        <button
        className={`${
          accountType === "instructor"
            ? "bg-[#1B1B1D] text-white"
            : "bg-transparent text-gray-400"
        } py-2 px-5 rounded-full transition-all duration-200`}
        onClick={() => setAccountType("instructor")}
      >
        Instructor
      </button>
      </div>

      <form onSubmit={submitHandler} className="flex flex-col w-full gap-y-4 mt-6">
        {/* First and Last Name */}
        <div className="flex gap-x-4 mt-4">
          <label>
            <p className="text-white text-xl mb-1 leading-[1.375]">First Name <sup>*</sup></p>
            <input
              required
              type="text"
              name="firstName"
              onChange={changeHandler}
              placeholder="Enter your first name"
              value={formData.firstName}
             className="rounded-[0.5rem] w-full p-[12px] text-xl"
              style={{backgroundColor:'#1B1B1D', color: "#F5F5F5"}}
            />
          </label>

          <label>
            <p className="text-white text-xl mb-1 leading-[1.375]">Last Name <sup>*</sup></p>
            <input
              required
              type="text"
              name="lastName"
              onChange={changeHandler}
              placeholder="Enter your last name"
              value={formData.lastName}
             className="rounded-[0.5rem] w-full p-[12px] text-xl"
              style={{backgroundColor:'#1B1B1D', color: "#F5F5F5"}}
            />
          </label>
        </div>

        {/* Email */}
        <label>
          <p className="text-white text-xl mb-1 leading-[1.375]">Email <sup>*</sup></p>
          <input
            required
            type="email"
            name="email"
            onChange={changeHandler}
            placeholder="Enter your email address"
            value={formData.email}
            className="rounded-[0.5rem] w-full p-[12px] text-xl"
            style={{backgroundColor:'#1B1B1D', color: "#F5F5F5"}}
          />
        </label>

        {/* Password and Confirm Password */}
        <div className="flex gap-x-4 mt-4">
          <label className="relative">
            <p className="text-white text-xl mb-1 leading-[1.375]">Create Password <sup>*</sup></p>
            <input
              required
              type={showPassword ? "text" : "password"}
              name="password"
              onChange={changeHandler}
              placeholder="Enter Password"
              value={formData.password}
             className="rounded-[0.5rem] w-full p-[12px] text-xl"
              style={{backgroundColor:'#1B1B1D', color: "#F5F5F5"}}
            />
            <span className="absolute right-3 top-[47px] cursor-pointer text-white" onClick={() => setShowPassword(prev => !prev)}>
              {showPassword ? <IoEyeSharp fontSize={24} fill='#AFB2bF' /> : <IoEyeOffSharp fontSize={24} fill='#AFB2bF'/>}
            </span>
          </label>

          <label className="relative">
            <p className="text-white text-xl mb-1 leading-[1.375]">Confirm Password <sup>*</sup></p>
            <input
              required
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              onChange={changeHandler}
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              className="rounded-[0.5rem] w-full p-[12px] text-xl"
              style={{backgroundColor:'#1B1B1D', color: "#F5F5F5"}}
            />
            <span  className="absolute right-3 top-[46px] cursor-pointer text-white" onClick={() => setShowConfirmPassword(prev => !prev)}>
              {showConfirmPassword ? <IoEyeSharp fontSize={24} fill='#AFB2bF'/> : <IoEyeOffSharp fontSize={24} fill='#AFB2bF'/>}
            </span>
          </label>
        </div>

        <button type="submit" className="bg-yellow-500 rounded-[50px] text-black h-[40px] mt-10">
          Create Account
        </button>
      </form>
    </div>
  );
}

export default SignUpForm;
