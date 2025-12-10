import cors from 'cors';
import type { Request, Response } from 'express';
import express from 'express';

const PORT = 8080;

const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req: Request, res: Response) => {
  res.send('OK');
});

app.listen(PORT, () => {
  console.log(`Service listening on port ${PORT}`);
});
