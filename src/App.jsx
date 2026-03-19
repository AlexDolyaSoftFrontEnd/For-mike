import React, { useState } from 'react';
import LoginForm from './components/LoginForm/LoginForm';
import RegisterForm from './components/RegisterForm/RegisterForm';
import ForgotPassword from './components/ForgotPassword/ForgotPassword';
import './App.css';

function App() {
  const [authMode, setAuthMode] = useState('login');

  return (
    <div className="app">
      {authMode === 'login' && (
        <LoginForm 
          onSwitchToRegister={() => setAuthMode('register')}
          onSwitchToForgot={() => setAuthMode('forgot')}
        />
      )}
      {authMode === 'register' && (
        <RegisterForm onSwitchToLogin={() => setAuthMode('login')} />
      )}
      {authMode === 'forgot' && (
        <ForgotPassword onSwitchToLogin={() => setAuthMode('login')} />
      )}
    </div>
  );
}

export default App;
