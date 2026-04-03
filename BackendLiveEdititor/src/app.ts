import express, { type Request, type Response } from 'express';
import cors from 'cors';
import { config } from './config/index.js';

const app = express();
app.use(express.static("public"))

app.use(
  cors({
    origin: config.CORS_ORIGIN,
  }),
);

app.use(express.json());


app.get('/health', (req: Request, res: Response) => {
  res
    .status(200)
    .json({ status: 'UP', message: 'Collaboration server is healthy' });
});

export default app;
