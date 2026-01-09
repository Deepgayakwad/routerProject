import React from "react"
import loginImg from "../assets/login.png";
import Template from "./Template";





function Login({setLoggedIn}){


    return (

    <Template
      title="Welcome Back"
      desc1="Build skills for todaya, tommarow,beyond."
      desc2="Education to future-proof your career."
      image={loginImg}
      formType="login"
      setLoggedIn={setLoggedIn}
    />
    );
}

export default Login;