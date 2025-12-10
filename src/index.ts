import cors from 'cors';
import type { Request, Response } from 'express';
import express from 'express';

const PORT = 4000;

const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req: Request, res: Response) => {
  res.send('OK');
});

app.listen(PORT, () => {
  console.log(`Comments service listening on port ${PORT}`);
});
