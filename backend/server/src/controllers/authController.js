const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(\+40|0)7\d{8}$/;

const register = async (req, res) => {
	const { name, phone, email, password, confirmPassword } = req.body;

	if (!name || !email || !password) {
		return res.status(400).json({ message: "Numele, email-ul și parola sunt obligatorii" });
	}
	if (!EMAIL_REGEX.test(email)) {
		return res.status(400).json({ message: "Email invalid" });
	}
	if (!PHONE_REGEX.test(phone)) {
		return res.status(400).json({ message: "Numar de telefon invalid." });
	}
	if (password.length < 6) {
		return res.status(400).json({ message: "Parola trebuie să aibă minim 6 caractere" });
	}
	if (confirmPassword !== undefined && password !== confirmPassword) {
		return res.status(400).json({ message: "Parolele nu coincid" });
	}

	const exists = await User.findOne({ email: email.toLowerCase() });
	if (exists) {
		return res.status(409).json({ message: "Exista deja un cont cu acest email." });
	}

	const user = await User.create({ name, phone, email, password });

	//avem grija sa nu trimitem parola
	res.status(201).json({
		message: "Cont creat.",
		user: { id: user._id, name: user.name, phone: user.phone, email: user.email },
	});
};

module.exports = { register };
