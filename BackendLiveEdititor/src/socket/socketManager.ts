import { Server } from 'socket.io';

import http from 'http';
import { YSocketIO } from 'y-socket.io/dist/server';

import { config } from '../config/index.js';

export const setUpSocket = (server: http.Server) => {
  const io = new Server(server, {
    cors: {
      origin: config.CORS_ORIGIN,
      methods: ['GET', 'POST'],
    },
  });

  //yjs integration
  const ysocketio = new YSocketIO(io);
  ysocketio.initialize();
  io.on('connection', (socket) => {
    console.log(` Client connected: ${socket.id}`);

    socket.on('disconnect', () => {
      console.log(` Client disconnected: ${socket.id}`);
    });
  });

  return io;
};
