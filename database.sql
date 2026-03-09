-- Sletter tabellene hvis de allerede eksisterer, så vi starter friskt
DROP TABLE IF EXISTS skuespiller_i_film;
DROP TABLE IF EXISTS skuespillere;
DROP TABLE IF EXISTS filmer;
DROP TABLE IF EXISTS bilmerker;
DROP TABLE IF EXISTS users;

-- Lager en tabell for brukere med id og navn
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100)
);

-- Legger inn noen brukere i users-tabellen
INSERT INTO users (name) VALUES
    ('Iusup'),
    ('Mattias'),
    ('Carmen')
    ('Carsten');

-- Lager en tabell for bilmerker med id og merke
CREATE TABLE bilmerker (
    id SERIAL PRIMARY KEY,
    merke VARCHAR(100)
);

-- Legger inn noen bilmerker i bilmerker-tabellen
INSERT INTO bilmerker (merke) VALUES
    ('Toyota'),
    ('BMW'),
    ('Skoda'),
    ('Ford');

-- Lager en tabell for filmer med id og tittel
CREATE TABLE filmer (
    id SERIAL PRIMARY KEY,
    tittel VARCHAR(100) NOT NULL
);

-- Legger inn noen filmer i filmer-tabellen
INSERT INTO filmer (tittel) VALUES
    ('Spider-Man: No Way Home'),
    ('Avengers: Endgame'),
    ('Dune');
-- Lager en tabell for skuespillere med id og navn
CREATE TABLE skuespillere (
    id SERIAL PRIMARY KEY,
    navn VARCHAR(100) NOT NULL
);

-- Legger inn noen skuespillere i skuespillere-tabellen
INSERT INTO skuespillere (navn) VALUES
    ('Zendaysa'),
    ('Tom Holland'),
    ('Robert Downey Jr'),
    ('Tom Cruise');


-- Lager en koblingstabell som viser hvilke skuespillere som har spilt i hvilke filmer
-- skuespiller_id peker på en skuespiller i skuespillere-tabellen
-- film_id peker på en film i filmer-tabellen
CREATE TABLE skuespiller_i_film (
    id SERIAL PRIMARY KEY,
    skuespiller_id INT REFERENCES skuespillere(id),
    film_id INT REFERENCES filmer(id)
);

-- Legger inn data - hvilke skuespillere spilte i hvilke filmer
-- Keanu Reeves (id=1) spilte i alle tre Matrix-filmene (id=1,2,3)
-- Laurence Fishburne (id=2) spilte i alle tre Matrix-filmene
-- Carrie-Anne Moss (id=3) spilte i alle tre Matrix-filmene
INSERT INTO skuespiller_i_film (skuespiller_id, film_id) VALUES
    (1, 1),  -- Zendaya i Spider-Man
    (1, 3),  -- Zendaya i Dune
    (2, 1),  -- Tom Holland i Spider-Man
    (3, 2);  -- Robert Downey Jr i Avengers