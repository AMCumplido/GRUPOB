import express from 'express';
import path from 'path';
import {createConectionServices} from "./services/conectionServices.js";
import {createConnectionController} from "./controllers/connectionController.js";
import {createConecctionRouter} from "./routes/connection.js";
import {createTimeController} from "./controllers/timeController.js";
import {createTimeRouter} from "./routes/time.js";

import {createServer} from 'http';

const connectionService = createConectionServices();
const connectionController = createConnectionController(connectionService);
const connectionRoutes = createConecctionRouter(connectionController);

const timeController = createTimeController();
const timeRoutes = createTimeRouter(timeController)
// Instance of Express application
const app = express();

// Middleware for parsing JSON
app.use(express.json());
app.set('json spaces', 2);

// Serve the static files of the game (dist/)
app.use(express.static(path.join(import.meta.dirname, '..', '..', 'dist')));

app.use('/api/connected', connectionRoutes)
app.use('/api/time', timeRoutes) //FALTA METERLO EN EL PROPIO JUEGO

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const server = createServer(app);

server.listen(8080, () => {
  console.log('Server running on http://localhost:8080');
});
