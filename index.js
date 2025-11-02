const express = require('express');
const bodyParser = require('body-parser'); // Middleware para parsear el cuerpo de las solicitudes
const router = express.Router();
const personajeRoutes = require('./src/routes/personajeRoutes');

const app = express();
const port = 3002;

app.use(bodyParser.json()); // Configurar body-parser para parsear JSON
//Rutas
app.use('/api/personajes', personajeRoutes);

// iniciar el servidor
app.listen(port, ()=>{
    console.log(`Servidor corriendo en http://localhost:${port}`);
})

