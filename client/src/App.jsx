import React, { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './components/Login';
import ChatRoom from './components/ChatRoom';

function AppInner() {
  const { user } = useContext(AuthContext);
  return user ? <ChatRoom /> : <Login />;
}

export default function App() {
  return <AuthProvider><AppInner /></AuthProvider>;
}