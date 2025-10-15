const express = require("express");
const path = require("path");
const app = express();
const PORT = 8000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "static")));

app.get("/movies", (req, res) => {
  const movies = [
    { title: "Avengers Endgame", image: "/images/AvengersEndgame.jpg" },
    {
      title: "Avengers Infinity War",
      image: "/images/AvengersInfinityWar.jpg",
    },
    { title: "Spiderman", image: "/images/spiderman.jpg" },
    { title: "Star Wars", image: "/images/Starwars.avif" },
    { title: "Transformers", image: "/images/transformers.jpg" },
  ];
  res.render("movies", { movies });
});

app.get("/theaters", (req, res) => {
  const theaters = [
    {
      city: "Pasay City",
      name: "Newport Performing Arts Theater",
      image: "/images/Pasay.jpg",
    },
    { city: "Pasay City", name: "Aliw Theater", image: "/images/Pasay2.jpg" },
    {
      city: "Pasay City",
      name: "Tanghalang Pambansa",
      image: "/images/Pasay3.jpg",
    },
    {
      city: "Pasay City",
      name: "Folk Arts Theater",
      image: "/images/Pasay4.jpg",
    },
    {
      city: "Manila",
      name: "Bellevue Theater Historic Site",
      image: "/images/Manila.jpg",
    },
  ];
  res.render("theaters", { theaters });
});

app.get("/movies/new", (req, res) => {
  res.render("movies_new");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
