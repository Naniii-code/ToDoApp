
import React, { useRef, useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import ToDoApp from './pages/ToDoApp';
function App() 
{
  return (
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<SignUp />}/>
      <Route path="/login" element={<SignIn />} />
      <Route path="/todo" element={<ToDoApp />} />
    </Routes>
   </BrowserRouter>
  );
}

export default App
