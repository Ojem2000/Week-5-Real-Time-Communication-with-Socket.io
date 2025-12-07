import { io } from 'socket.io-client';

let socket;
export const createSocket = () => {
  if (!socket) socket = io('http://localhost:5000');
  return socket;
};