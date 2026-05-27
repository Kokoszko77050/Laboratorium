const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Bartosz Kokoszko 77050');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});