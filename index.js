const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Serveren kjører!');
});

app.get('/deltagere-1', (req, res) => {
    res.send(`
        <h1>Deltakere i klassen</h1>
        <ul>
            <li>Iusup</li>
            <li>Mattias</li>
            <li>Carmen</li>
            <li>Nell</li>
        </ul>
    `);
});

app.listen(3000, () => {
  console.log('Serveren er startet på http://localhost:3000');
});