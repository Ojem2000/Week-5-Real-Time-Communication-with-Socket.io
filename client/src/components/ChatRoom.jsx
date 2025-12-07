import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { createSocket } from '../socket/socket';

export default function ChatRoom() {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [presence, setPresence] = useState([]);
  const socket = createSocket();

  useEffect(() => {
    if (!user) return;
    socket.emit('join', { username: user.username, room: user.room });
    socket.on('message', (msg) => setMessages((prev) => [...prev, msg]));
    socket.on('presence', (data) => setPresence(data.users));
    return () => {
      socket.off('message');
      socket.off('presence');
    };
  }, [user]);

  const send = () => {
    socket.emit('message', { text });
    setText('');
  };

  return (
    <div>
      <h3>Room: {user.room}</h3>
      <ul>{presence.map((u) => <li key={u}>{u}</li>)}</ul>
      <div>{messages.map((m) => <p key={m.id}><b>{m.from}:</b> {m.text}</p>)}</div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}