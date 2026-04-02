const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

let movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },
  { id: 2, title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski", year: 1999 },
  { id: 3, title: "Interstellar", director: "Christopher Nolan", year: 2014 }
];

app.get('/movies', (req, res) => {
  const { year } = req.query;

  if (year) {
    const filtered = movies.filter(m => m.year === Number(year));
    return res.status(200).json(filtered);
  }

  res.status(200).json(movies);
});

app.get('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.status(200).json(movie);
});


app.post('/movies', (req, res) => {
  const { title, director, year } = req.body || {};

  if (!title || !director || !year) {
    return res.status(400).json({ message: "გთხოვთ, შეავსოთ ყველა ველი: title, director, year" });
  }

  if (typeof year !== 'number') {
    return res.status(400).json({ message: "year უნდა იყოს რიცხვი" });
  }

  const newMovie = {
    id: movies.length ? movies[movies.length - 1].id + 1 : 1,
    title,
    director,
    year
  };

  movies.push(newMovie);
 
  res.status(201).json(newMovie);
});


app.patch('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  const { title, director, year } = req.body;

  if (title !== undefined) movie.title = title;
  if (director !== undefined) movie.director = director;
  if (year !== undefined) {
    if (typeof year !== 'number') {
      return res.status(400).json({ message: "year must be number" });
    }
    movie.year = year;
  }

  res.status(200).json(movie);
});


app.delete('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = movies.findIndex(m => m.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }

  movies.splice(index, 1);

  res.status(200).json({ message: "Movie deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
