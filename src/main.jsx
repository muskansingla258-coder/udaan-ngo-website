import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App.jsx';
import './index.css';

/**
 * Main Application Entry Point
 * Syllabus Concepts:
 * - React 18 createRoot API
 * - Redux Provider + BrowserRouter initialization
 * - StrictMode for development quality checks
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Redux Provider makes the store available to every component */}
    <Provider store={store}>
      {/* future flags opt in to React Router v7 behaviour and silence console warnings */}
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
