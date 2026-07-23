const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Utilise les DNS de Google
const express = require("express");
const dotenv = require("dotenv"); 
const connectDB = require("./Config/db");
const cors = require("cors");

dotenv.config();

connectDB();

const app = express();
app.use(cors({  origin: "http://localhost:5173", }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API backend en ligne");
});

app.use("/api/auth", require("./Routes/authRoutes"));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur le PORT ${PORT}`);
});
