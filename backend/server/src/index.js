require("dotenv").config()
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use((req, res, next) => {
	console.log(req.method, req.url);
  next();
});
app.use("/api/vlogs", require("./routes/vlogs"));

app.get("/api/health", (req, res) => {
	res.json({ ok: true, time: new Date() });
});

const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server pornit pe http://localhost:${PORT}`));
