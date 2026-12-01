const Vlog = require("../models/Vlog");

// get /api/vlogs - toate vlogurile, cele mai noi primele
const getVlogs = async (req, res) => {
	const vlogs = await Vlog.find()
		.sort({ createdAt: -1 })
		.populate("creator", "name");
	res.json(vlogs);
};

// get /api/vlogs/:id - vizioneaza un vlog, creste numarul de likeuri
const getVlog = async (req, res) => {
	const vlog = await Vlog.findByIdAndUpdate(
		req.params.id,
		{ $inc: { views: 1 } },
		{ new: true }
	).populate("creator", "name");

	if (!vlog)
		return res.status(404).json({ message: "Vlogul nu exista!" });

	res.json(vlog);
};

// post /api/vlogs - vlog nou
const postVlog = async (req, res) => {
	const { title, description } = req.body;

	if (!title || !description) {
		return res.status(400).json({ message: "Titlul si descrierea sunt obligatorii!" });
	}

	const vlog = await Vlog.create({
		title,
		description,
		creator: req.body.creator,
	})

	res.status(201).json(vlog);
};

module.exports = { getVlogs, getVlog, postVlog };
