import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Section1 from './components/Section1'
import TabForm from './components/TabForm'
import Account from './components/Account'
import ForgotPassword from './components/ForgotPassword'
function App() {
 
  return (
    <Routes>
      {/* <Section1/>
      <TabForm/> */}
        <Route path="/" element={<Account />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
  )
}

export default App
