import React from 'react';

export default function About(props) {
  const myStyle = {
    color: props.mode === 'dark' ? 'white' : '#182b49',
    backgroundColor: props.mode === 'dark' ? '#111' : 'white',
  };

  return (
    <div className="container" >
      <h1 className="my-3" style={{color: props.mode === 'dark' ? 'white' : '#182b49'}}>About TextUtils</h1>

      <div className="accordion" id="accordionExample" style={myStyle}>
        {/* Section 1 */}
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              style={myStyle}
              data-bs-toggle="collapse"
              data-bs-target="#sectionOne"
              aria-expanded="true"
              aria-controls="sectionOne"
            ><strong>
              What is TextUtils?
              </strong>
            </button>
          </h2>
          <div
            id="sectionOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              TextUtils is a fast and simple text utility tool built with React.
              It lets you transform your text instantly — convert to uppercase
              or lowercase, apply inverse or alternating case, and analyze word
              and character counts with a live preview.
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              style={myStyle}
              data-bs-toggle="collapse"
              data-bs-target="#sectionTwo"
              aria-expanded="false"
              aria-controls="sectionTwo"
            >
              <strong>Why use TextUtils?</strong>
            </button>
          </h2>
          <div
            id="sectionTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              Whether you're drafting content, cleaning up text, studying, or
              coding, TextUtils helps you quickly format and analyze your text.
              It removes the manual work, so you can focus on writing instead
              of fixing formatting.
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              style={myStyle}
              data-bs-toggle="collapse"
              data-bs-target="#sectionThree"
              aria-expanded="false"
              aria-controls="sectionThree"
            >
              <strong>Features of TextUtils</strong>
            </button>
          </h2>
          <div
            id="sectionThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <ul>
                <li>✔ Convert text to Uppercase / Lowercase</li>
                <li>✔ Inverse Case & Alternating Case</li>
                <li>✔ Accurate word and character count</li>
                <li>✔ Real-time preview</li>
                <li>✔ Dark mode synced with navbar toggle</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Removed separate dark mode button */}
    </div>
  );
}
