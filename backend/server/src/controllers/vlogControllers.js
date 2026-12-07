const Vlog = require("../models/Vlog");

// get /api/vlogs
const getVlogs = async (req, res) => {
  const tags = parseTags(req.query.tags);
  const filter = tags.length ? { tags: { $in: tags } } : {};

  const vlogs = await Vlog.find(filter)
    .sort({ createdAt: -1 })
    .populate("creator", "name");
  res.json(vlogs);
};

// get /api/vlogs/:id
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

// post /api/vlogs
const postVlog = async (req, res) => {
	const { title, description, tags, imageUrl, videoUrl } = req.body;

	if (!title || !description) {
		return res.status(400).json({ message: "Titlul si descrierea sunt obligatorii!" });
	}

	const vlog = await Vlog.create({
  title,
  description,
  tags: parseTags(tags),
  imageUrl,
  videoUrl,
  creator: req.user._id,
	});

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
	if (req.body.tags !== undefined) vlog.tags = parseTags(req.body.tags);
  if (req.body.imageUrl !== undefined) vlog.imageUrl = req.body.imageUrl;
  if (req.body.videoUrl !== undefined) vlog.videoUrl = req.body.videoUrl;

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

const parseTags = (input) => {
  if (!input) return [];
  const list = Array.isArray(input) ? input : String(input).split(",");
  return [...new Set(list.map((t) => String(t).trim().toLowerCase()).filter(Boolean))];
};

const getTags = async (req, res) => {
  const all = await Vlog.distinct("tags");
  const search = String(req.query.search || "").trim().toLowerCase();
  const tags = search ? all.filter((t) => t.includes(search)) : all;
  res.json(tags.sort());
};

module.exports = { getVlogs, getVlog, postVlog, updateVlog, deleteVlog, toggleLike, getTopVlogs, parseTags, getTags };
