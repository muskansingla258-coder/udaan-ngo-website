import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

/**
 * Main Application Entry Point
 * Syllabus Concepts:
 * - React 18 createRoot API
 * - BrowserRouter initialization
 * - StrictMode for development quality checks
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* future flags opt in to React Router v7 behaviour and silence console warnings */}
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
