// TextForm.js
import React, { useState } from 'react';

export default function TextForm(props) {
  const [text, setText] = useState(' ');

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase", "success");
  };

  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase", "success");
  };

  const inverseCase = (str) =>
    str.replace(/./g, (char) =>
      char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()
    );

  const handleInverseClick = () => {
    setText(inverseCase(text));
    props.showAlert("Text inverted", "success");
  };

  const alternatingCase = (str) => {
    let result = '';
    let toggle = true;

    for (let char of str) {
      if (/[a-zA-Z]/.test(char)) {
        result += toggle ? char.toUpperCase() : char.toLowerCase();
        toggle = !toggle;
      } else {
        result += char;
      }
    }
    return result;
  };

  const handleAlternatingClick = () => {
    setText(alternatingCase(text));
    props.showAlert("Alternating case applied", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  // Only style buttons differently in dark mode
  const darkButtonStyle =
  props.mode === 'dark'
    ? {
        backgroundColor: darkenColor(props.darkColor, 15), // slightly darker
        borderColor: darkenColor(props.darkColor, 35),     // clearly visible border
        color: "white"                                     // readable text
      }
    : {};

    
  // Darken HEX color by percentage
    function darkenColor(hex, percent) {
    let num = parseInt(hex.replace('#', ''), 16);
    let amt = Math.round(2.55 * percent);

    let R = (num >> 16) - amt;
    let G = ((num >> 8) & 0x00FF) - amt;
    let B = (num & 0x0000FF) - amt;

    return (
        "#" +
        (
        0x1000000 +
        (R < 0 ? 0 : R > 255 ? 255 : R) * 0x10000 +
        (G < 0 ? 0 : G > 255 ? 255 : G) * 0x100 +
        (B < 0 ? 0 : B > 255 ? 255 : B)
        )
        .toString(16)
        .slice(1)
    );
    }
    const wordCount = text.trim().length === 0 
    ? 0 
    : text.trim().split(/\s+/).length;

    const charCount = text.trim().length;



  return (
    <>
      <div
        className="container"
        style={{ color: props.mode === 'dark' ? 'white' : '#182b49' }}
      >
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            style={{
              backgroundColor: props.mode === 'dark' ? '#111' : 'white',
              color: props.mode === 'dark' ? 'white' : '#182b49',
            }}
            id="myBox"
            rows="15"
          ></textarea>
        </div>
        <button
          className="btn btn-primary mx-2 my-2"
          disabled={text.length===0}
          style={darkButtonStyle}
          onClick={handleUpClick}
        >
          Convert to Uppercase
        </button>
        <button
          className="btn btn-primary mx-2 my-2"
          disabled={text.length===0}
          style={darkButtonStyle}
          onClick={handleLowClick}
        >
          Convert to Lowercase
        </button>
        <button
          className="btn btn-primary mx-2 my-2"
          disabled={text.length===0}
          style={darkButtonStyle}
          onClick={handleInverseClick}
        >
          Inverse Case
        </button>
        <button
          className="btn btn-primary mx-2 my-2"
          disabled={text.length===0}
          style={darkButtonStyle}
          onClick={handleAlternatingClick}
        >
          Alternating Case
        </button>
      </div>

      <div
        className="container my-2"
        style={{ color: props.mode === 'dark' ? 'white' : '#182b49' }}
      >
        <h1>Your text summary</h1>
        <p>{wordCount} words and {charCount} characters</p>
        <p>{0.008 * text.split(' ').filter((element)=>{return element.length!==0}).length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : 'Nothing to preview!'}</p>
      </div>
    </>
  );
}
