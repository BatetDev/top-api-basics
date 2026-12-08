import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Received a GET HTTP method');
});

app.post('/', (req, res) => {
  res.send('Received a POST HTTP method');
});

app.put('/', (req, res) => {
  res.send('Received a PUT HTTP method');
});

app.delete('/', (req, res) => {
  res.send('Received a DELETE HTTP method');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}!`);
});
