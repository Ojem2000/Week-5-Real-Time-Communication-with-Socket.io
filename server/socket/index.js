import { v4 as uuidv4 } from 'uuid';

const users = new Map();
const rooms = new Map();

export default function socketHandler(io) {
  io.on('connection', (socket) => {
    socket.on('join', ({ username, room }, cb) => {
      users.set(socket.id, { username, room });
      socket.join(room);
      if (!rooms.has(room)) rooms.set(room, new Set());
      rooms.get(room).add(socket.id);
      io.to(room).emit('presence', {
        users: Array.from(rooms.get(room)).map(id => users.get(id).username)
      });
      cb && cb({ ok: true });
    });

    socket.on('message', (data) => {
      const sender = users.get(socket.id);
      io.to(sender.room).emit('message', {
        id: uuidv4(),
        from: sender.username,
        text: data.text,
        ts: Date.now()
      });
    });

    socket.on('disconnect', () => {
      const user = users.get(socket.id);
      if (user && rooms.has(user.room)) {
        rooms.get(user.room).delete(socket.id);
        io.to(user.room).emit('presence', {
          users: Array.from(rooms.get(user.room)).map(id => users.get(id).username)
        });
      }
      users.delete(socket.id);
    });
  });
}