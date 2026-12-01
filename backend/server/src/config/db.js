const mongoose = require("mongoose");

const connectDB = async () => {
try {
	await mongoose.connect(process.env.MONGO_URI);
	console.log("MongoDB conectat");
} catch (err) {
	console.error("Erroare la conectarea cu MonngoDB:", err.message);
	process.exit(1);
	}
};

module.exports = connectDB;
