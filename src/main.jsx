import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LanguageProvider, useLang } from './i18n';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { MenuProvider } from './context/MenuContext';
import './index.css';

// Toasts follow the page direction and use an Arabic-capable font stack.
function LocalizedToaster() {
  const { dir } = useLang();
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          direction: dir,
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.9)',
          borderRadius: '999px',
          color: '#33241b',
          boxShadow: '0 8px 32px rgba(74,53,40,0.15)',
          fontFamily: 'Inter, Tajawal, sans-serif',
          fontSize: '14px',
        },
        success: { iconTheme: { primary: '#c49a45', secondary: '#fff' } },
      }}
    />
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
      <AuthProvider>
        <MenuProvider>
          <CartProvider>
            <App />
            <LocalizedToaster />
          </CartProvider>
        </MenuProvider>
      </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
