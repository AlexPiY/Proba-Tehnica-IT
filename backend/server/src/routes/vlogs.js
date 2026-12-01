const express = require("express");
const { getVlog, getVlogs, postVlog } = require("../controllers/vlogControllers.js");

const router = express.Router();

router.get("/", getVlogs);
router.get("/id", getVlog);
router.post("/", postVlog);

module.exports = router;
