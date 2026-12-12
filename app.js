const express = require('express');
const config = require('./config');
const { renderPage } = require('./views/page');

const app = express();

app.disable('x-powered-by');

app.get('/', (req, res) => {
  const runtime = {
    commit: process.env.GIT_SHA || 'local',
    nodeVersion: process.version,
    env: process.env.NODE_ENV || 'production',
    uptime: process.uptime(),
    now: new Date().toLocaleString('es-DO', { timeZone: 'America/Santo_Domingo' }),
  };
  res.type('html').send(renderPage(config, runtime));
});

app.get('/api/info', (req, res) => {
  res.json({
    estudiante: config.estudiante,
    curso: config.curso,
    examen: config.examen,
    proyecto: config.proyecto,
    commit: process.env.GIT_SHA || 'local',
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
