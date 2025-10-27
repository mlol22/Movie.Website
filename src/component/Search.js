import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
} from "@mui/material";

const Search = () => {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("q");
  const [movieList, setMovieList] = useState([]); // ✅ full movie list
  const [searchResults, setSearchResults] = useState([]); // ✅ filtered list

  // Fetch all movies initially
  useEffect(() => {
    const fetchAllMovies = async () => {
      const url =
        "https://api.themoviedb.org/3/discover/movie?api_key=b45baceb9e46291e6feb260c9c422d30";
      try {
        const response = await fetch(url);
        const data = await response.json();
        setMovieList(data.results);
      } catch (error) {
        console.error("Error fetching all movies:", error);
        setMovieList([]);
      }
    };
    fetchAllMovies();
  }, []);

  // Fetch search results when query changes
  useEffect(() => {
    if (!searchTerm) return;

    const fetchSearchResults = async () => {
      const url =
        "https://api.themoviedb.org/3/discover/movie?api_key=b45baceb9e46291e6feb260c9c422d30";
      try {
        const response = await fetch(url);
        const data = await response.json();
        const filtered = data.results.filter((movie) =>
          movie.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setSearchResults(filtered);
      } catch (error) {
        console.error("Error fetching search results:", error);
        setSearchResults([]);
      }
    };

    fetchSearchResults();
  }, [searchTerm]);

  // Pick which list to show
  const displayList = searchTerm ? searchResults : movieList;

  return (
    <Container maxWidth="lg" style={{ marginTop: "2rem" }}>
      <Typography variant="h4" gutterBottom align="center">
        {searchTerm
          ? `Search results for: "${searchTerm}"`
          : "All Movies"}
      </Typography>

      {displayList.length === 0 ? (
        <Typography variant="h6" align="center" color="textSecondary">
          No movies found.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {displayList.map((movie) => (
            <Grid item xs={12} sm={6} md={4} key={movie.id}>
              <Link
                to={`/movies/${movie.id}`}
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
                    <Typography variant="h6" component="div" align="center">
                      {movie.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Search;
