const express = require("express");
const router = express.Router();
const { addNote, getNotesByLead } = require("../controllers/noteController");
const { protect } = require("../middleware/auth");

router.route("/").post(protect, addNote);

router.route("/:leadId").get(protect, getNotesByLead);

module.exports = router;
