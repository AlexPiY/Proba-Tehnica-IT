const express = require("express");
const {
  getVlogs, getVlog, postVlog, updateVlog, deleteVlog,
  toggleLike, getTopVlogs, getTags,
} = require("../controllers/vlogControllers");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", getVlogs);
router.get("/top", getTopVlogs);
router.get("/tags", getTags);
router.get("/:id", getVlog);
router.post("/", protect, postVlog);
router.post("/:id/like", protect, toggleLike);
router.put("/:id", protect, updateVlog);
router.delete("/:id", protect, deleteVlog);

module.exports = router;
