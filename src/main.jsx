import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom' // Ye import karein
// src/main.jsx or src/index.js
import 'bootstrap/dist/css/bootstrap.min.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* Isse wrap karein */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)