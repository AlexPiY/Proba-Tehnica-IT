const Vlog = require("../models/Vlog");

// get /api/users/me
const getMe = async (req, res) => {
  const vlogs = await Vlog.find({ creator: req.user._id }).sort({ createdAt: -1 });

  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      role: req.user.role,
      createdAt: req.user.createdAt,
    },
    vlogs,
  });
};

module.exports = { getMe };
