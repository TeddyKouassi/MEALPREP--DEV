const express = require("express");
const dotenv = require("dotenv"); 
const connectDB = require("./backend/Config/db");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API backend en ligne");
});

app.use("/api/auth", require("./backend/Routes/authRoutes"));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur le PORT ${PORT}`);
});
