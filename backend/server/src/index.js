require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// 1. Middleware globale
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// 2. Rute
app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/users"));
app.use("/api/vlogs", require("./routes/vlogs"));

// 3. Ruta inexistenta
app.use((req, res) => res.status(404).json({ message: "Endpoint inexistent" }));

// 4. Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server pornit pe http://localhost:${PORT}`));
});