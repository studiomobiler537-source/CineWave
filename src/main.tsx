import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import InstallPrompt from './InstallPrompt';
import './styles.css';

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
      scope: import.meta.env.BASE_URL,
    }).catch((error) => {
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