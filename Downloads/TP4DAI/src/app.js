import express from 'express';
import { obtenerHora } from './time.js';

const app = express();
app.get('/', (req, res) => {
    res.send('Bienvenido al servidor de hora');
  });
  
  app.get('/hora', (req, res) => {
    res.send(obtenerHora());
  });

  app.get('/fecha-completa', (req, res) => {
    const ahora = new Date();
    const fechaCompleta = ahora.toLocaleString('es-AR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  
    res.send(fechaCompleta);
  });
  export default app;
  