import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inquiries = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/contact', (req, res) => {
    const { name, phone, email, service, message } = req.body || {};

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ error: 'Please provide your full name.' });
    }
    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      return res.status(400).json({ error: 'Please provide a valid phone number.' });
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailPattern.test(email.trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (!service || typeof service !== 'string') {
      return res.status(400).json({ error: 'Please select a required service.' });
    }
    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return res.status(400).json({ error: 'Please share a brief overview of your project (at least 10 characters).' });
    }

    const referenceId = `NHP-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      referenceId,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service: service.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };
    inquiries.push(record);

    return res.status(201).json({
      success: true,
      referenceId,
      submittedAt: record.submittedAt,
      message: 'Your enquiry has been recorded by our Lagos advisory desk.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Newage Home Property Investment server listening on http://localhost:${PORT}`);
  });
}

startServer();
