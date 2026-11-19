import React, { useEffect, useState } from "react";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import Register from "./pages/Register";
import { ToastContainer } from "react-toastify";
import Profile from "./userInfo/Profile";
import Dashboard from "./components/dashboard/Dashboard";
import Assessment from "./pages/Assessment";
import { useDispatch } from "react-redux";
import { getUser } from "./redux/thunk/userThunk";
import Career from "./pages/Career";
import Skills from "./pages/Skills";
import Roadmap from "./pages/Roadmap";
import AiGuidance from "./pages/Ai-Guidance";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/dashboard" element={<Dashboard />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/assessment" element={<Assessment />}></Route>
          <Route path="/career" element={<Career />}></Route>
          <Route path="/skills" element={<Skills />}></Route>
          <Route path="/roadmap" element={<Roadmap />}></Route>
          <Route path="/ai-guidance" element={<AiGuidance />}></Route>
        </Routes>
      </BrowserRouter>
      
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
  );
};

export default App;
