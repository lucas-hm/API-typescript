import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir archivos estáticos desde la carpeta public
app.use(express.static(path.join(__dirname, '../public')));

// Ruta para servir el HTML desde public/page/index.html
app.get('/pagina', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/page/index.html'));
});

app.listen(PORT, () => {
    console.log('http://localhost:' + PORT);
});
