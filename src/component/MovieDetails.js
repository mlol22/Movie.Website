import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Container, CardMedia, Box, Rating, Typography } from "@mui/material";

const MovieDetails = () => {
  const { id } = useParams(); // ✅ correct destructuring
  const [movie, setMovie] = useState(null);

  const movieDetailsUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=b45baceb9e46291e6feb260c9c422d30`;

  useEffect(() => {
    fetch(movieDetailsUrl)
      .then((res) => res.json()) // ✅ fixed typo
      .then((json) => setMovie(json))
      .catch((err) => console.error("Error fetching movie details:", err));
  }, [id]);

  if (!movie) return <Typography>Loading...</Typography>; // ✅ prevents early render

  return (
    <Container
      maxWidth="lg"
      style={{
        marginTop: "2rem",
        display: "flex",
        gap: "2rem",
        alignItems: "center",
      }}
    >
      <CardMedia
        component="img"
        height="300"
        image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <Box
        sx={{
          backgroundColor: "#f5f5f5",
          padding: "2rem",
          borderRadius: "8px",
        }}
      >
        <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold", color: "#333" }}>
          {movie.title}
        </Typography>

        <Typography
          variant="body1"
          paragraph
          sx={{ fontSize: "1.2rem", color: "#555", lineHeight: 1.8 }}
        >
          {movie.overview}
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 600, marginBottom: "1rem" }}>
          Release Date:{" "}
          <span style={{ fontWeight: "normal" }}>{movie.release_date}</span>
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Type:{" "}
          <span style={{ fontWeight: "normal" }}>
            {Array.isArray(movie.genres)
              ? movie.genres.map((genre) => genre.name).join(", ")
              : "N/A"}
          </span>
        </Typography>

        <Box
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: "1rem",
          }}
        >
          <Typography variant="h6" style={{ marginRight: "1rem" }}>
            Rating:
          </Typography>
          <Rating
            value={movie.vote_average ? movie.vote_average / 2 : 0}
            precision={0.5}
            readOnly
          />
          <Typography variant="body2" style={{ marginLeft: "1rem" }}>
            ({movie.vote_count})
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default MovieDetails;
