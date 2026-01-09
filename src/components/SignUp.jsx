import React from "react";
import SignUpImg from "../assets/signup.png";
import Template from "./Template";

function SignUp({ setLoggedIn }) {
  return (
    <Template
      title="Join the millions learning to code with StudyNotion for free"
      desc1="Build skills for today, tomorrow, and beyond."
      desc2="Education to future-proof your career."
      image={SignUpImg}
      formType="signup"  // ✅ Corrected
      setLoggedIn={setLoggedIn}  // ✅ Passed from props
    />
  );
}

export default SignUp;
