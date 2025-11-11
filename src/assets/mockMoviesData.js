// Temporary mock data while TMDB is down
export const mockMovies = {
  now_playing: [
    {
      id: 1,
      title: "The Shawshank Redemption",
      original_title: "The Shawshank Redemption",
      backdrop_path: "https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
      overview: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison.",
      vote_average: 8.7,
      release_date: "1994-09-23",
      runtime: 142,
      genres: [{ id: 18, name: "Drama" }, { id: 80, name: "Crime" }],
      tagline: "Fear can hold you prisoner. Hope can set you free."
    },
    {
      id: 2,
      title: "The Godfather",
      original_title: "The Godfather",
      backdrop_path: "https://image.tmdb.org/t/p/original/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
      overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family.",
      vote_average: 8.7,
      release_date: "1972-03-14",
      runtime: 175,
      genres: [{ id: 18, name: "Drama" }, { id: 80, name: "Crime" }],
      tagline: "An offer you can't refuse."
    },
    {
      id: 3,
      title: "The Dark Knight",
      original_title: "The Dark Knight",
      backdrop_path: "https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      overview: "Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and District Attorney Harvey Dent.",
      vote_average: 8.5,
      release_date: "2008-07-16",
      runtime: 152,
      genres: [{ id: 28, name: "Action" }, { id: 80, name: "Crime" }, { id: 18, name: "Drama" }],
      tagline: "Why So Serious?"
    },
    {
      id: 4,
      title: "Pulp Fiction",
      original_title: "Pulp Fiction",
      backdrop_path: "https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
      overview: "A burger-loving hit man, his philosophical partner, and a washed-up boxer converge in this sprawling crime caper.",
      vote_average: 8.5,
      release_date: "1994-09-10",
      runtime: 154,
      genres: [{ id: 80, name: "Crime" }, { id: 53, name: "Thriller" }],
      tagline: "Just because you are a character doesn't mean you have character."
    },
    {
      id: 5,
      title: "Forrest Gump",
      original_title: "Forrest Gump",
      backdrop_path: "https://image.tmdb.org/t/p/original/7c9UVPPiTPltouxRVY6N9uUaUQN.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
      overview: "A man with a low IQ has accomplished great things in his life and been present during significant historic events.",
      vote_average: 8.5,
      release_date: "1994-06-23",
      runtime: 142,
      genres: [{ id: 35, name: "Comedy" }, { id: 18, name: "Drama" }, { id: 10749, name: "Romance" }],
      tagline: "The world will never be the same once you've seen it through the eyes of Forrest Gump."
    }
  ],
  popular: [
    {
      id: 6,
      title: "Inception",
      original_title: "Inception",
      backdrop_path: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
      overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life.",
      vote_average: 8.4,
      release_date: "2010-07-15",
      runtime: 148,
      genres: [{ id: 28, name: "Action" }, { id: 878, name: "Science Fiction" }, { id: 53, name: "Thriller" }],
      tagline: "Your mind is the scene of the crime."
    },
    {
      id: 7,
      title: "Interstellar",
      original_title: "Interstellar",
      backdrop_path: "https://image.tmdb.org/t/p/original/pbrkL804c8yAv3zBZR4QPEafpAR.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.",
      vote_average: 8.4,
      release_date: "2014-11-05",
      runtime: 169,
      genres: [{ id: 12, name: "Adventure" }, { id: 18, name: "Drama" }, { id: 878, name: "Science Fiction" }],
      tagline: "Mankind was born on Earth. It was never meant to die here."
    }
  ],
  top_rated: [
    {
      id: 8,
      title: "The Matrix",
      original_title: "The Matrix",
      backdrop_path: "https://image.tmdb.org/t/p/original/icmmSD4vTTDKOq2vvdulafOGw93.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
      overview: "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins forces with mysterious rebels.",
      vote_average: 8.2,
      release_date: "1999-03-30",
      runtime: 136,
      genres: [{ id: 28, name: "Action" }, { id: 878, name: "Science Fiction" }],
      tagline: "Welcome to the Real World."
    }
  ],
  upcoming: [
    {
      id: 9,
      title: "Gladiator",
      original_title: "Gladiator",
      backdrop_path: "https://image.tmdb.org/t/p/original/2oZklIzUbvZXXzIFzv7Hi3zYnNp.jpg",
      poster_path: "https://image.tmdb.org/t/p/original/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
      overview: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.",
      vote_average: 8.2,
      release_date: "2000-05-01",
      runtime: 155,
      genres: [{ id: 28, name: "Action" }, { id: 18, name: "Drama" }, { id: 12, name: "Adventure" }],
      tagline: "What we do in life echoes in eternity."
    }
  ]
};

// Cast data
export const mockCast = {
  1: [
    {
      id: 101,
      name: "Tim Robbins",
      character: "Andy Dufresne",
      profile_path: "https://image.tmdb.org/t/p/w200/hsCU1JUzTKJKULLl0FYlESHljCP.jpg"
    },
    {
      id: 102,
      name: "Morgan Freeman",
      character: "Ellis Boyd 'Red' Redding",
      profile_path: "https://image.tmdb.org/t/p/w200/jPsLqiYGSofU4s6BjrxnefMfabb.jpg"
    }
  ]
};

// Video data
export const mockVideos = {
  1: {
    name: "The Shawshank Redemption - Trailer",
    key: "6hB3S9bIaco",
    published_at: "2014-02-05",
    type: "Trailer"
  },
  2: {
    name: "The Godfather - Trailer",
    key: "sY1S34973zA",
    published_at: "2014-03-12",
    type: "Trailer"
  },
  3: {
    name: "The Dark Knight - Trailer",
    key: "EXeTwQWrcwY",
    published_at: "2008-05-12",
    type: "Trailer"
  }
};