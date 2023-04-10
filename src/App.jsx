import React from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Home from "./component/Home"
import Login from "./component/Login"
import Navbar from "./component/Navbar"
import ImageGenerationForm from './component/Generator'


const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <main className="sm:p-8 px-4 py-8 w-full bg-[#f9fafe] min-h-[calc(100vh-73px)]">
      <div className="container">
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path="/generate" element={<ImageGenerationForm/>}/>
      </Routes>
      </div>
      </main>
      
      </BrowserRouter>

    </div>
  )
}

export default App