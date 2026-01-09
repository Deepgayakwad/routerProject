import { useState } from 'react';
import './App.css';
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import DashBoard from "./components/DashBoard";
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  const [isLoggedIn, setLoggedIn] = useState(false);

  return (
    <div style={{ backgroundColor: '#0F172A' }} className="w-screen h-screen flex flex-col">
  <Navbar isLoggedIn={isLoggedIn} setLoggedIn={setLoggedIn} />

  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
    <Route path="/signup" element={<SignUp setLoggedIn={setLoggedIn} />} />
    <Route path="/dashboard" element={
      <PrivateRoute isLoggedIn={isLoggedIn}>

              <DashBoard />
      </PrivateRoute>
     
      } />
  </Routes>
</div>

  );
}

export default App;
