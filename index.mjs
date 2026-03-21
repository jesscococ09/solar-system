import express from "express";
import fetch from "node-fetch";
const planets = (await import("npm-solarsystem")).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", async (req, res) => {
    const response = await fetch('https://pixabay.com/api/?key=5589438-47a0bca778bf23fc2e8c5bf3e&per_page=50&orientation=horizontal&q=solar%20system');
    const data = await response.json();
    let random = Math.floor(Math.random() * 50);
    let randomImage = data.hits[random].webformatURL;
    res.render("home.ejs", {randomImage});
});

// app.get("/mercury", (req, res) => {
//     let mercuryInfo = planets.getMercury();
//     console.log(mercuryInfo);
//     res.render("mercury.ejs", {mercuryInfo});
// });

app.get("/planetInfo", (req, res) => {
    let planetName = req.query.planet;
    let planetInfo = planets[`get${planetName}`]();
    res.render("planet.ejs", {planetInfo, planetName});
});

app.get("/asteroid", (req, res) => {
    let asteroidInfo = planets.getAsteroids();
    res.render("asteroid.ejs", {asteroidInfo});
});

app.get("/comet", (req, res) => {
    let cometInfo = planets.getComets();
    res.render("comet.ejs", {cometInfo});
});

app.get("/nasa", async (req, res) => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const localDate = `${year}-${month}-${day}`;
    const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=' + localDate);
    const data = await response.json();
    let nasaImage = data.url;
    res.render("nasa.ejs", {nasaImage});
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});