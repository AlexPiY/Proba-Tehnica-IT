//deprecated, vezi index.js din /src

import express from "express"
import mongoose, { mongo } from "mongoose";

const app = express();
const PORT = 6969;

mongoose.connect("MONGO_URI");

const userSchema = new mongoose.Schema({
	email: String,
	password: String,
	username: String,
	first_name: String,
	last_name: String,
	id: Number,
})

const vlogSchema = new mongoose.Schema({
	title: String,
	creator: String,
	views: Number,
})

const userModel = new mongoose.model('users', userSchema);
const vlogModel = new mongoose.model('vlog', vlogSchema);


app.post("/user-post", (req, res) => {
	userModel.create({
		name: req.body.name,
		parola: req.body.parola
	});

	res.status().send()
})

app.listen(PORT, () => {
	console.log("E bile!");
})
