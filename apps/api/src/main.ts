import express from 'express';
import authRoutes from './auth/auth.routes';
import taskRoutes from './tasks/tasks.routes';

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'OK' });
});

const port = process.env.PORT || 3333;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
