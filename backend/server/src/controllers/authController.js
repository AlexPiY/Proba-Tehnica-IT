const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(\+40|0)7\d{8}$/;

const register = async (req, res) => {
	const { name, phone, email, password, confirmPassword } = req.body;

	if (!name || !email || !password) {
		return res.status(400).json({ message: "Numele, email-ul si parola sunt obligatorii" });
	}
	if (!EMAIL_REGEX.test(email)) {
		return res.status(400).json({ message: "Email invalid" });
	}
	if (phone && !PHONE_REGEX.test(phone)) {
		return res.status(400).json({ message: "Numar de telefon invalid." });
	}
	if (password.length < 6) {
		return res.status(400).json({ message: "Parola trebuie sa aiba minim 6 caractere" });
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


const create_token = (user) =>
	jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

const login = async (req, res) => {
		const { email, password } = req.body;
	
		if (!email || !password) {
			return res.status(400).json({ message: "Emailul si parola sunt obligatorii!" });
		}
	
	const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
	
	if (!user || user.password !== password) {
		return res.status(401).json({ message: "Email sau parola gresita!" });
	}
	
	res.json({
		token: create_token(user),
		user: { id: user._id, email: user.email, phone: user.phone, name: user.name, role: user.role },
	});
};
	
module.exports = { register , login };
