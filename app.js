"use strict";

// ====== MOVIE APP - SESSION 2 -> 3 ======


// Now using external JSON data instead of local arrays


// DOM reference
const movieListContainer = document.querySelector("#movie-list");

// // Display single movie (virker til alt!) - funktion der både genererer HTML og tilføjer til DOM!

function displayMovie(movieObject) {
    const genreString = movieObject.genre.join(", ");
    const actorsString = movieObject.actors.join(", "); // Ny linje!

    
    const movieHTML = `
    <article class="movie-card" tabindex="0" data-description="${movieObject.description}">
    <img src="${movieObject.image}" 
    alt="Poster of ${movieObject.title}" 
    class="movie-poster" />
    <div class="movie-info">
    <h3>${movieObject.title} <span class="movie-year">(${movieObject.year})</span></h3>
    <p class="movie-genre">${genreString}</p>
    <p class="movie-rating">⭐ ${movieObject.rating}</p>
    <p class="movie-director"><strong>Director:</strong> ${movieObject.director}</p>
    </div>
    </article>
    `;
    
    // Tilføj direkte til DOM
    movieListContainer.insertAdjacentHTML("beforeend", movieHTML);
    console.log(`${movieObject.title} tilføjet til DOM!`);
    }
    


// ========== DISPLAY ALL MOVIES ==========

function displayMovies(movieArray) {
  // Ryd container først
  movieListContainer.innerHTML = "";

  console.log(`🎬 Viser ${movieArray.length} movies...`);

  // Loop gennem alle movies
  for (const movie of movieArray) {
    displayMovie(movie); // Samme funktion til alt!
  }

  console.log(`🎉 ${movieArray.length} movies vist successfully!`);
}


// ========== MAIN ASYNC FUNCTION ==========

async function loadMovies() {
  console.log("🌐 Henter alle movies fra JSON...");

  const response = await fetch("https://raw.githubusercontent.com/cederdorff/race/refs/heads/master/data/movies.json");
  const moviesFromJSON = await response.json();

  console.log("📊 JSON data modtaget:", moviesFromJSON.length, "movies");

  // Vis alle movies fra JSON!
  displayMovies(moviesFromJSON);
}

// Start processen
loadMovies();







/*

const movies = [
    {
    id: 1,
    title: "Barbie",
    year: 2023,
    genre: ["Adventure", "Comedy", "Fantasy"],
    rating: 7.0,
    director: "Greta Gerwig",
    image: "https://upload.wikimedia.org/wikipedia/en/0/0b/Barbie_2023_poster.jpg",
    actors: ["Margot Robbie", "Ryan Gosling", "America Ferrera"],
    description:
    "Barbie and Ken embark on a journey of self-discovery after leaving the utopian Barbie Land for the real world."
},
{
  id: 2,
  title: "Dune",
  year: 2021,
  genre: ["Adventure", "Drama", "Sci-Fi"],
  rating: 8.0,
  director: "Denis Villeneuve",
  image: "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg",
  actors: ["Timothée Chalamet", "Rebecca Ferguson", "Oscar Isaac"],
  description:
    "Paul Atreides leads nomadic tribes in a battle to control the desert planet Arrakis and its valuable spice."
},
{
  id: 3,
  title: "Dune: Part Two",
  year: 2024,
  genre: ["Action", "Adventure", "Drama"],
  rating: 8.7,
  director: "Denis Villeneuve",
  image:
    "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_.jpg",
  actors: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
  description:
    "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family."
},
{
    id: 4,
    title: "Everything Everywhere All at Once",
    year: 2022,
    genre: ["Action", "Adventure", "Comedy"],
    rating: 7.8,
    director: "Daniel Kwan, Daniel Scheinert",
    image: "https://m.media-amazon.com/images/M/MV5BOWNmMzAzZmQtNDQ1NC00Nzk5LTkyMmUtNGI2N2NkOWM4MzEyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    actors: ["Michelle Yeoh", "Ke Huy Quan", "Stephanie Hsu", "Jamie Lee Curtis"],
    description: "kort beskrivelse af filmen"
},
{
    id: 5,
    title: "Fight Club",
    year: 1999,
    genre: ["Drama"],
    rating: 8.8,
    director: "David Fincher",
    image: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
    actors: ["Edward Norton", "Brad Pitt", "Helena Bonham Carter", "Jared Leto"],
    description: "Kort beskrivelse af filmen"
},
{
    id: 6,
    title: "Forrest Gump",
    year: 1994,
    genre:["Drama", "Romance"],
    rating: 8.8,
    director: "Robert Zemeckis",
    image: "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg",
    actors: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"],
    description: "Kort beskrivelse af filmen"
},
{
    id: 7,
    title: "Goodfellas",
    year: 1990,
    genre: ["Biography", "Crime", "Drama"],
    rating: 8.7,
    director: "Martin Scorsese",
    image: "https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg",
    actors: ["Ray Liotta", "Robert De Niro", "Joe Pesci", "Paul Sorvino"],
    description: "Kort beskrivelse af filmen"
},
{
    id: 8,
    title: "Inception",
    year: 2010,
    genre: ["Action", "Adventure", "Sci-Fi"],
    rating: 8.8,
    director: "Christopher Nolan",
    image: "https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_.jpg",
    actors: ["Leonardo DiCaprio", "Cillian Murphy", "Joseph Gordon-Levitt", "Tom Hardy"],
    description: "Kort beskrivelse af filmen"
},
{
    id: 9,
    title: "The Devil Wears Prada",
    year: 2006,
    genre: ["Drama", "Comedy"],
    rating: 7.0,
    director: "David Frankel",
    image: "https://upload.wikimedia.org/wikipedia/en/e/e7/The_Devil_Wears_Prada_main_onesheet.jpg",
    actors: ["Meryl Streep", "Anne Hathaway", "Emily Blunt", "Stanly Tucci"],
    description: "about a aspiring journalist who lands a job as the assistant to a powerful and demanding editor-in-chief of a high-fashion magazine, forcing her to navigate the cutthroat world of fashion while questioning her own values and ambitions."
},
];

*/