import React, { useState, useEffect } from "react";
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from "@mui/material";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Link } from "react-router-dom";

const MovieList = () => {
  const url =
    "https://api.themoviedb.org/3/discover/movie?api_key=b45baceb9e46291e6feb260c9c422d30";
  const featureMoviesUrl =
    "https://api.themoviedb.org/3/movie/popular?api_key=b45baceb9e46291e6feb260c9c422d30";
  const upcomingMoviesUrl =
    "https://api.themoviedb.org/3/movie/upcoming?api_key=b45baceb9e46291e6feb260c9c422d30";

  const [movieList, setMovieList] = useState([]);
  const [featureMovies, setFeatureMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((json) => setMovieList(json.results || []))
      .catch((err) => console.error("Error fetching movies:", err));

    fetch(featureMoviesUrl)
      .then((res) => res.json())
      .then((json) => setFeatureMovies(json.results || []))
      .catch((err) => console.error("Error fetching featured movies:", err));

    fetch(upcomingMoviesUrl)
      .then((res) => res.json())
      .then((json) => setUpcomingMovies(json.results || []))
      .catch((err) => console.error("Error fetching upcoming movies:", err));
  }, []);

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 1280 }, items: 5 },
    desktop: { breakpoint: { max: 1280, min: 1024 }, items: 4 },
    tablet: { breakpoint: { max: 1024, min: 768 }, items: 2 },
    mobile: { breakpoint: { max: 768, min: 0 }, items: 1 },
  };

  const upcomingResponsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 1280 }, items: 1 },
    desktop: { breakpoint: { max: 1280, min: 1024 }, items: 1 },
    tablet: { breakpoint: { max: 1024, min: 768 }, items: 1 },
    mobile: { breakpoint: { max: 768, min: 0 }, items: 1 },
  };

  return (
    <Container maxWidth="lg" style={{ marginTop: "2rem" }}>
      {/* ===== All Movies ===== */}
      <Typography variant="h4" gutterBottom>
        All Movies
      </Typography>
      <Carousel
        autoPlay
        infinite
        responsive={responsive}
        removeArrowOnDeviceType={["tablet", "mobile"]}
      >
        {movieList.map((movie) => (
          <Link
            to={`/movies/${movie.id}`}
            key={movie.id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Card
              style={{
                margin: "1rem",
                height: "100%",
                transition: "transform 0.3s",
              }}
              className="movie-card"
            >
              <CardMedia
                component="img"
                height="300"
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                style={{
                  margin: "1rem auto",
                  borderRadius: "8px",
                  maxWidth: "100%",
                  objectFit: "cover",
                }}
              />
              <CardContent>
                <Typography variant="h6" align="center">
                  {movie.title}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Carousel>

      {/* ✅ New “See All” button under All Movies */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "1rem",
        }}
      >
        <Link to="/allmovies" style={{ textDecoration: "none" }}>
          <Button variant="contained" color="primary">
            See All
          </Button>
        </Link>
      </div>

      {/* ===== Featured Films ===== */}
      <Typography variant="h4" gutterBottom style={{ marginTop: "2rem" }}>
        Featured Films
      </Typography>

      <Box
        display="flex"
        gap="1rem"
        flexWrap="wrap"
        justifyContent="center"
      >
        {featureMovies.map((movie) => (
          <Link
            to={`/movies/${movie.id}`}
            key={movie.id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Card
              style={{
                width: "250px",
                transition: "transform 0.3s",
              }}
              className="movie-card"
            >
              <CardMedia
                component="img"
                height="300"
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
              <CardContent>
                <Typography variant="body1" align="center">
                  {movie.title}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Box>

      {/* ✅ See All button for Featured Films */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "1rem",
        }}
      >
        <Link to="/features" style={{ textDecoration: "none" }}>
          <Button variant="contained" color="primary">
            See All
          </Button>
        </Link>
      </div>

      {/* ===== Upcoming Movies ===== */}
      <Typography variant="h4" gutterBottom style={{ marginTop: "3rem" }}>
        Upcoming Movies
      </Typography>
      <Carousel
        autoPlay
        infinite
        responsive={upcomingResponsive}
        removeArrowOnDeviceType={["tablet", "mobile"]}
      >
        {upcomingMovies.map((movie) => (
          <Link
            to={`/movies/${movie.id}`}
            key={movie.id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Card
              style={{
                margin: "1rem",
                height: "100%",
                transition: "transform 0.3s",
              }}
              className="movie-card"
            >
              <CardMedia
                component="img"
                height="300"
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
              <CardContent>
                <Typography variant="h6" align="center">
                  {movie.title}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Carousel>
    </Container>
  );
};

export default MovieList;
