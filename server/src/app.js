import express from 'express';

const app = express();

app.use(express.json());

app.get('/api/v1/health', (_request, response) => {
  response.json({
    success: true,
    data: { status: 'ok' },
  });
});

export default app;
