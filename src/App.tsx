import { useEffect, useState, useRef } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {LandingPage} from '../src/Pages/LandingPage.tsx'
import { ChatPage } from './Pages/ChatPage.tsx';
import './App.css'

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage/>}></Route>
        <Route path='/chat/:id' element={<ChatPage/>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )

}


export default App
