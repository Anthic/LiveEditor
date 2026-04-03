import http from 'http';
import app from './app.js';
import { setUpSocket } from './socket/socketManager.js';
import { config } from './config/index.js';

const server = http.createServer(app);

setUpSocket(server);

server.listen(config.PORT, () => {
  console.log(
    `Production-ready server running at http://localhost:${config.PORT}`,
  );
});
