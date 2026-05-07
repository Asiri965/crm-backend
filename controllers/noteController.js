const Note = require("../models/Note");
const Lead = require("../models/Lead");

//@desc Add a note to a lead
//@route POST /api/notes
//@access Private
const addNote = async (req, res) => {
  try {
    const { content, leadId } = req.body;

    // Check if the lead exists
    const leadExists = await Lead.findById(leadId);
    if (!leadExists) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const note = new Note({
      content,
      lead: leadId,
      createdBy: req.user._id,
    });

    const createdNote = await note.save();

    //Populate the created note with lead and user details
    const populatedNote = await Note.findById(createdNote._id).populate(
      "createdBy",
      "email",
    );

    res.status(201).json({
      success: true,
      data: populatedNote,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//@desc Get notes for a specific lead
//@route GET /api/notes/:leadId
//@access Private
const getNotesByLead = async (req, res) => {
  try {
    const notes = await Note.find({
      lead: req.params.leadId,
    })
      .populate("createdBy", "email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addNote,
  getNotesByLead,
};
