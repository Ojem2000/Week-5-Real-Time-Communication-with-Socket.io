import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('general');
  const { setUser } = useContext(AuthContext);

  const handleSubmit = e => {
    e.preventDefault();
    if (username) setUser({ username, room });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder='Username' />
      <input value={room} onChange={e => setRoom(e.target.value)} placeholder='Room' />
      <button type='submit'>Join</button>
    </form>
  );
}