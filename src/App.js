import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieDetails from './component/MovieDetails';
import Home from './component/Home';
import AllMovies from './component/AllMovies';
import Features from './component/Features/Features';
import Navbar from './Navbar';
import Search from "./component/Search"
import UpComing from './component/Upcoming/Upcoming';
import Footer from './footer';
function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />             {/* Main page */}
        <Route path="/movies/:id" element={<MovieDetails />} />  {/* Movie details */}
        <Route path="/all-movies" element={<AllMovies />} />
        <Route path="/features" element={<AllMovies />} /> 
           <Route path="/search" element={<Search />} /> 
              <Route path="/upcoming" element={<UpComing />} />   {/* See all movies */}
      </Routes>
    <Footer/>
    </BrowserRouter>
  );
}

export default App;
