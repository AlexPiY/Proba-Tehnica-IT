const express = require("express");
const { getVlog, getVlogs, postVlog, updateVlog, deleteVlog } = require("../controllers/vlogControllers.js");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", getVlogs);
router.get("/top", getTopVlogs);
router.get("/:id", getVlog);
router.post("/", protect, createVlog);
router.post("/:id/like", protect, toggleLike);
router.put("/:id", protect, updateVlog);
router.delete("/:id", protect, deleteVlog);

module.exports = router;
