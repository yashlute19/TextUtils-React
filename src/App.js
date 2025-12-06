// App.js
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, { useState } from 'react';
import About from './components/About';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";


function App() {
  const [mode, setMode] = useState('light'); // light / dark
  const [darkColor, setDarkColor] = useState('#182b49'); // default dark theme color

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = darkColor; // ✅ use chosen color
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';   // ✅ light mode unchanged
    }
  };

  // called from Navbar when user picks a color
  const handleDarkColorChange = (color) => {
    setDarkColor(color);
    if (mode === 'dark') {
      // if already in dark mode, update background immediately
      document.body.style.backgroundColor = color;
    }
  };

  return (
    <>
    <Router>
      <Navbar
        title="TextUtils"
        mode={mode}
        toggleMode={toggleMode}
        darkColor={darkColor}
        onDarkColorChange={handleDarkColorChange}
      />
      <div className="container my-3">
      <Routes>
          <Route exact path="/about" element={<About mode={mode} darkColor={darkColor}/> }/>
  
         
          <Route exact path="/" element={<TextForm heading="Enter the text to analyze below" mode={mode} darkColor={darkColor}/>}/>
      </Routes>
      </div>
      </Router>
    </>
  );
}

export default App;
