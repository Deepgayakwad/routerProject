import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";  // add .png extension here
import { toast } from "react-toastify";

function Navbar(props) {
   
    let isLoggedIn = props.isLoggedIn;
    let setLoggedIn = props.setLoggedIn;

  return (
    <div className="flex justify-between items-center w-11/12 max-w-[1160px] py-4 mx-auto">
      <Link to="/">
        <img src={logo} alt="logo" width={160} height={32} loading="lazy" />
      </Link>

      <nav>
            <ul className="flex gap-9 text-2xl text-white">
               
               <li>
                <Link to="/">Home</Link>
                </li>

                <li>
                <Link to="/">About</Link>
                </li>

                <li>
                <Link to="/">Contact</Link>
                </li>

              
            </ul>
      </nav>


      {/* Login - SignUp - Logout - Dashboard */}

     <div className="flex ml-5 mr-3 gap-9 text-2xl flex-row items-center">
        { !isLoggedIn && 
             <Link to="/login">
                <button style={{backgroundColor: 'rgba(31, 41, 55, 0.9)',bordercolor:'#1E293B'}} 
                 className=" text-white py-[8px] px-[12px] rounded-[8px] border"
                >Login</button>
             </Link>
   
          }    
          { !isLoggedIn && 
             <Link to="/signup">
                <button onClick={() =>{
                     setLoggedIn(false);
                     toast.success("Logged out");
                }}  style={{backgroundColor: 'rgba(31, 41, 55, 0.9)',bordercolor:'#1E293B'}} 
                 className=" text-white py-[8px] px-[12px] rounded-[8px] border">SignUp</button>
             </Link>
   
          }    
          { isLoggedIn && 
             <Link to="/logout">
                <button onClick={() =>{
                     setLoggedIn(false);
                     toast.success("Logged out");
                }} style={{backgroundColor: 'rgba(31, 41, 55, 0.9)',bordercolor:'#1E293B'}} 
                 className=" text-white py-[8px] px-[12px] rounded-[8px] border">
                    LogOut</button>
             </Link>
   
          }    
          { isLoggedIn && 
             <Link to="/dashboard">
                <button style={{backgroundColor: 'rgba(31, 41, 55, 0.9)',bordercolor:'#1E293B'}} 
                 className=" text-white py-[8px] px-[12px] rounded-[8px] border">DashBoard</button>
             </Link>
   
          }    
         
     </div>

    </div>
  );
}

export default Navbar;

