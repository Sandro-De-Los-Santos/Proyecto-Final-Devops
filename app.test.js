const request = require('supertest');
const app = require('./app');
const config = require('./config');

describe('Aplicacion Hola Mundo', () => {
  test('GET / responde 200 y contiene "Hola Mundo"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
    expect(res.text).toContain('Hola Mundo');
  });

  test('GET / muestra el nombre y la matricula del estudiante', async () => {
    const res = await request(app).get('/');
    expect(res.text).toContain(config.estudiante.nombre);
    expect(res.text).toContain(config.estudiante.matricula);
  });

  test('GET /api/info devuelve los datos del proyecto', async () => {
    const res = await request(app).get('/api/info');
    expect(res.statusCode).toBe(200);
    expect(res.body.proyecto.nombre).toBe(config.proyecto.nombre);
    expect(res.body.estudiante.matricula).toBe(config.estudiante.matricula);
  });

  test('GET /health responde status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
