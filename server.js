const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const VERIFY_TOKEN = "anjus_kitchen_secret_token_123";

// Meta verification GET endpoint
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log("Webhook Verified Successfully!");
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Incoming message POST endpoint
app.post('/webhook', (req, res) => {
  const body = req.body;
  console.log("Incoming Message:", JSON.stringify(body, null, 2));
  res.status(200).send('EVENT_RECEIVED');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
