const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
	const header = req.headers.authorization || "";
	const [type, token] = header.split(" ");

	if (type !== "Bearer" || !token) {
		return res.status(401).json({ message: "Nu esti autentificat" });
	}

	try {
		const { id } = jwt.verify(token, process.env.JWT_SECRET);
		const user = await User.findById(id);
		if (!user)
			return res.status(401).json({ message: "Userul nu mai exista." });

		req.user = user;
		next();
	} catch (err) {
		return res.status(401).json({ message: "Token invalid sau expirat" });
	}

};

const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Nu ai permisiunea necesara" });
  }
  next();
};

module.exports = { protect, requireRole };
