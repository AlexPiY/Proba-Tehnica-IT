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
		creator: req.user._id,   // din token, NU din req.body
	})

	res.status(201).json(vlog);
};

const isOwner = (vlog, user) => vlog.creator.equals(user._id);

// put /api/vlogs/:id
const updateVlog = async (req, res) => {
  const vlog = await Vlog.findById(req.params.id);
  if (!vlog) return res.status(404).json({ message: "Vlogul nu exista" });

  if (!isOwner(vlog, req.user)) {
    return res.status(403).json({ message: "Poti edita doar vlogurile tale" });
  }

  const { title, description } = req.body;
  if (title !== undefined) vlog.title = title;
  if (description !== undefined) vlog.description = description;

  await vlog.save();
  res.json(vlog);
};

// delete /api/vlogs/:id
const deleteVlog = async (req, res) => {
  const vlog = await Vlog.findById(req.params.id);
  if (!vlog) return res.status(404).json({ message: "Vlogul nu exista" });

  if (!isOwner(vlog, req.user) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Nu ai voie sa stergi acest vlog" });
  }

  await vlog.deleteOne();
  res.json({ message: "Vlog sters" });
};

// post /api/vlogs/:id/like
const toggleLike = async (req, res) => {
  const vlogId = req.params.id;
  const userId = req.user._id;

  
  const liked = await Vlog.findOneAndUpdate(
    { _id: vlogId, likes: { $ne: userId } },
    { $push: { likes: userId }, $inc: { likeCount: 1 } },
    { new: true }
  );
  if (liked) return res.json({ liked: true, likeCount: liked.likeCount });

  const unliked = await Vlog.findOneAndUpdate(
    { _id: vlogId, likes: userId },
    { $pull: { likes: userId }, $inc: { likeCount: -1 } },
    { new: true }
  );
  if (unliked) return res.json({ liked: false, likeCount: unliked.likeCount });

  res.status(404).json({ message: "Vlogul nu exista" });
};

// get /api/vlogs/top?limit=3
const getTopVlogs = async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 3, 20);

  const top = await Vlog.find()
    .sort({ likeCount: -1, createdAt: -1 })
    .limit(limit)
    .populate("creator", "name");

  res.json(top);
};

module.exports = { getVlogs, getVlog, postVlog, updateVlog, deleteVlog, toggleLike, getTopVlogs };
