import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { UniversityProvider } from './context/UniversityContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UniversityProvider>
        <App />
      </UniversityProvider>
    </BrowserRouter>
  </React.StrictMode>
);
