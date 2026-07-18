import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Global fetch interceptor to rewrite API paths for Zoho Catalyst production deployment
const originalFetch = window.fetch;
window.fetch = function (input, init) {
  let url = typeof input === 'string' ? input : (input instanceof Request ? input.url : '');
  
  // Check if it's a relative path starting with /api/ or an absolute path pointing to /api/ on the same host
  const isApiCall = url.startsWith('/api/') || 
    (url.startsWith(window.location.origin) && url.slice(window.location.origin.length).startsWith('/api/'));
    
  if (isApiCall) {
    const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
    if (isProduction) {
      const path = url.startsWith('/api/') ? url : url.slice(window.location.origin.length);
      const newUrl = `/server/crime_analytics_api${path}`;
      if (typeof input === 'string') {
        input = newUrl;
      } else if (input instanceof Request) {
        input = new Request(newUrl, input);
      }
    }
  }
  return originalFetch(input, init);
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
