// Experiment 6: Express Server Serving Multiple HTML Pages
import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

async function sendHtmlFile(fileName, res) {
  try {
    const filePath = path.join(__dirname, 'public', fileName);
    const content = await readFile(filePath, 'utf-8');
    res.status(200).type('html').send(content);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).type('text/plain').send('Internal Server Error');
  }
}

app.get('/', (req, res) => sendHtmlFile('index.html', res));
app.get('/about', (req, res) => sendHtmlFile('about.html', res));
app.get('/contact', (req, res) => sendHtmlFile('contact.html', res));

app.use((req, res) => {
  res.status(404).type('text/plain').send('Page not found');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
