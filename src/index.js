import 'dotenv/config';
import express from 'express';
import { randomUUID as uuidv4 } from 'node:crypto';

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  req.me = users[1];
  next();
});

let users = {
  1: {
    id: '1',
    username: 'Robin Wieruch',
  },
  2: {
    id: '2',
    username: 'Dave Davids',
  },
};

let messages = {
  1: {
    id: '1',
    text: 'Hello World',
    userId: '1',
  },
  2: {
    id: '2',
    text: 'Bye World',
    userId: '2',
  },
};

app.get('/users', (req, res) => {
  res.send(Object.values(users));
});

app.get('/users/:userId', (req, res) => {
  res.send(users[req.params.userId]);
});

app.get('/messages', (req, res) => {
  res.send(Object.values(messages));
});

app.post('/messages', (req, res) => {
  const id = uuidv4();
  const message = {
    id,
    text: req.body.text,
    userId: req.me.id,
  };

  messages[id] = message;

  return res.send(message);
});

app.get('/messages/:messageId', (req, res) => {
  res.send(messages[req.params.messageId]);
});

app.put('/messages/:messageId', (req, res) => {
  const { messageId } = req.params;
  const { text } = req.body;

  // 1. Validation (400 Bad Request)
  if (!text || typeof text !== 'string' || text.trim() === '') {
    return res.status(400).json({ error: 'Valid "text" field is required.' });
  }

  // 2. Existence check (404 Not Found)
  if (!messages[messageId]) {
    return res.status(404).json({ error: 'Message not found.' });
  }

  // 3. Update the object
  messages[messageId] = {
    ...messages[messageId],
    text: text.trim(),
    updatedAt: new Date().toISOString(),
  };

  // 4. Return updated message (200 OK)
  return res.status(200).json(messages[messageId]);
});

app.delete('/messages/:messageId', (req, res) => {
  const { [req.params.messageId]: message, ...otherMessages } = messages;

  messages = otherMessages;

  return res.send(message);
});

app.listen(PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}!`);
});
