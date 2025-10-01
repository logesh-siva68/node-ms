import express from 'express';
import { router } from './routes/user';
import cors from 'cors';
import helmet from 'helmet';
export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());


app.get('/', (req, res) => {
  res.status(200).json({ message: 'Auth service is running on ' + process.env.PORT || 3001 });
});

app.use('/api/users', router);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

export default app;