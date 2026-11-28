
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Restaurant API is running successfully!");
});

app.get("/api/restaurants", (req, res) => {
    res.json([
        { id: 1, name: "Royal Restaurant", location: "Kolkata" },
        { id: 2, name: "Food Palace", location: "Howrah" }
    ]);
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
