// Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(props) {
  const presetColors = ['#182b49', '#0d6efd', '#6610f2', '#198754', '#dc3545'];

  return (
    <nav className={`navbar navbar-${props.mode} bg-${props.mode} navbar-expand-lg`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
          aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active"  to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
          </ul>

          {/* Color palette + dark mode toggle */}
          <div className="d-flex align-items-center">

            {/* Small color dots to choose dark theme color */}
            <div className="d-flex align-items-center me-3">
              {presetColors.map((color) => (
                <div
                  key={color}
                  onClick={() => props.onDarkColorChange(color)}
                  style={{
                    height: '20px',
                    width: '20px',
                    borderRadius: '50%',
                    backgroundColor: color,
                    cursor: 'pointer',
                    border:
                      props.darkColor === color ? '2px solid white' : '1px solid #999',
                    marginRight: '6px',
                  }}
                  title={color}
                ></div>
              ))}
            </div>

            {/* Color picker for custom dark theme color */}
            <input
              type="color"
              className="form-control form-control-color me-3"
              value={props.darkColor}
              onChange={(e) => props.onDarkColorChange(e.target.value)}
              title="Choose dark mode color"
            />

            {/* Dark mode toggle */}
            <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
              <input
                className="form-check-input"
                onClick={props.toggleMode}
                type="checkbox"
                id="flexswitchCheckDefault"
              />
              <label className="form-check-label" htmlFor="flexswitchCheckDefault">
                Enable DarkMode
              </label>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
