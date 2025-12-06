import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { Home } from "./components/pages/Home";
import { Movies } from "./components/pages/Movies";
import { Reviews } from "./components/pages/Reviews";
import { Cast } from "./components/pages/Cast";
import { Movie } from "./components/pages/Movie";
import { Header } from "./components/Header";

function App() {
  return (
    <>
      <Header></Header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />}></Route>
        <Route path="/movie/:id" element={<Movie />}>
          <Route path="cast" element={<Cast />} />
          <Route path="reviews" element={<Reviews />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
