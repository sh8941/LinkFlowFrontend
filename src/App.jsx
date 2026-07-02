import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './components/NavBar'
import Login from './pages/Login'
import Register from './pages/Register'
import Card from './components/Card'
import LinkCard from './components/LinkCard'
import LinkForm from './components/LinkForm'
import Dashboard from './pages/DashBoard'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AnalyticsPage from './pages/AnalyticsPage'
import CreateUrl from './components/createUrl'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const token = localStorage.getItem("token") || "";
  console.log(import.meta.env);
  console.log(import.meta.env.VITE_API_URL);

  return (
    <>
      <ToastContainer />
      <NavBar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics/:shortCode" element={<AnalyticsPage />} />
      </Routes>
    </>
  );
}
export default App
