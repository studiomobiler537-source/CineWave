import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import InstallPrompt from './InstallPrompt';
import './styles.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.error('Falha ao registrar o service worker:', error);
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <>
      <App />
      <InstallPrompt />
    </>
  </React.StrictMode>
);