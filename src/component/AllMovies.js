import React, { useState, useEffect } from 'react';
import { Container, Card, CardContent, CardMedia, Typography,Grid } from "@mui/material";

import 'react-multi-carousel/lib/styles.css';
import { Link } from 'react-router-dom'; // ✅ Make sure Link is imported

const MovieList = () => {
  const url = "https://api.themoviedb.org/3/discover/movie?api_key=b45baceb9e46291e6feb260c9c422d30";
 

  const [movieList, setMovieList] = useState([]);
  

  const getMovies = () => {
    // Fetch discover movies
    fetch(url)
      .then(res => res.json())
      .then(json => setMovieList(json.results))
      .catch(err => console.error("Error fetching movies:", err));

    
  };

  useEffect(() => {
    getMovies();
  }, []);

  

  return (
    <Container maxWidth="lg" style={{ marginTop: '2rem' }}>
      
      {/* All Movies */}
      <Typography variant="h4" gutterBottom>
        All Movies
      </Typography>
     <Grid container spacing={3}>
        {movieList.map((movie) => (
            <Grid item xs={12} sm={6} md={4} key={movie.id}>

          <Link
            to={`/movies/${movie.id}`}
            key={movie.id}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <Card
              style={{
                margin: '1rem',
                height: "100%",
                transition: 'transform 0.3s',
              }}
              className="movie-card"
            >
              <CardMedia
                component="img"
                height="300"
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                style={{
                  margin: '1rem auto',
                  borderRadius: '8px',
                  maxWidth: '100%',
                  objectFit: 'cover',
                }}
              />
              <CardContent>
                <Typography variant="h6" component="div" align="center">
                  {movie.title}
                </Typography>
              </CardContent>
            </Card>
          </Link>
          </Grid>
        ))}
        </Grid>
    
    </Container>
  );
};

export default MovieList;
