// Henter inn Express-biblioteket så vi kan lage en server
const express = require('express');
// Lager selve serveren vår
const app = express();

// Henter inn pg-biblioteket så vi kan snakke med databasen
const { Pool } = require('pg');

// Lager en forbindelse til databasen med brukernavn, passord og adresse
const pool = new Pool({
  user: 'postgres',           // brukernavn i databasen
  password: 'mysecretpassword', // passord til databasen
  host: 'localhost',          // databasen kjører på vår egen PC
  port: 5432,                 // porten databasen lytter på
});

// Forteller serveren at den skal servere filer fra public-mappen
app.use(express.static('public'));

// Når noen går til "/" viser vi bare en tekst
app.get('/', (req, res) => {
  res.send('Serveren kjører!');
});

// Når noen går til "/deltagere-1" viser vi en ferdigskrevet HTML-liste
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

// Når noen går til "/deltagere-2" henter vi bilmerker fra databasen og viser HTML
app.get('/deltagere-2', async (req, res) => {
    // Spør databasen om alle radene i bilmerker-tabellen
    const result = await pool.query('SELECT * FROM bilmerker');

    // Starter en HTML-side med overskrift
    let html = "<h1>Bilmerker</h1>"
    // Starter en HTML-liste
    html += "<ul>"

    // Går gjennom hver rad i databasen og legger til et <li>-element
    for( const row of result.rows ) {
        html += "<li>" + row.merke + "</li>"
    }

    // Avslutter listen og sender HTML tilbake til nettleseren
    html += "</ul>"
    res.send(html);
});

// Når noen går til "/bilmerker" henter vi bilmerker fra databasen og viser HTML
app.get('/bilmerker', async (req, res) => {
    // Spør databasen om alle radene i bilmerker-tabellen
    const result = await pool.query('SELECT * FROM bilmerker');

    // Starter en HTML-side med overskrift
    let html = "<h1>Bilmerker</h1>"
    // Starter en HTML-liste
    html += "<ul>"

    // Går gjennom hver rad i databasen og legger til et <li>-element
    for( const row of result.rows ) {
        html += "<li>" + row.merke + "</li>"
    }

    // Avslutter listen og sender HTML tilbake til nettleseren
    html += "</ul>"
    res.send(html);
});

// Når noen går til "/bilmerker-json" returnerer vi JSON i stedet for HTML
app.get('/bilmerker-json', async (req, res) => {
    // Spør databasen om alle radene i bilmerker-tabellen
    const result = await pool.query('SELECT * FROM bilmerker');
    // Sender dataene tilbake som JSON
    res.json(result.rows);
});

// Når noen går til "/deltagere-json" returnerer vi JSON med alle deltagere
app.get('/deltagere-json', async (req, res) => {
    // Henter alle radene fra users-tabellen
    const result = await pool.query('SELECT * FROM users');
    // Sender dataene tilbake som JSON
    res.json(result.rows);
});

// Når noen går til "/skuespillere-og-filmer" viser vi HTML
app.get('/skuespillere-og-filmer', async (req, res) => {
    const result = await pool.query(`
        SELECT skuespillere.navn, filmer.tittel
        FROM skuespiller_i_film
        JOIN skuespillere ON skuespiller_i_film.skuespiller_id = skuespillere.id
        JOIN filmer ON skuespiller_i_film.film_id = filmer.id
    `);
    let html = "<h1>Skuespillere og filmer</h1>"
    html += "<ul>"
    for( const row of result.rows ) {
        html += "<li>" + row.navn + " - " + row.tittel + "</li>"
    }
    html += "</ul>"
    res.send(html);
});

// Når noen går til "/skuespillere-og-filmer-json" returnerer vi JSON
app.get('/skuespillere-og-filmer-json', async (req, res) => {
    const result = await pool.query(`
        SELECT skuespillere.navn, filmer.tittel
        FROM skuespiller_i_film
        JOIN skuespillere ON skuespiller_i_film.skuespiller_id = skuespillere.id
        JOIN filmer ON skuespiller_i_film.film_id = filmer.id
    `);
    res.json(result.rows);
});
// Starter serveren på port 3000
app.listen(3000, () => {
  console.log('Serveren er startet på http://localhost:3000');
});