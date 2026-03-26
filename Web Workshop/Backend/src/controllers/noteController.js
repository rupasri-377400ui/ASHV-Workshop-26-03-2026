const Note = require("../models/Note");

// Create Note
exports.createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = new Note({
      user: req.user,
      title,
      content
    });

    const savedNote = await note.save();
    res.status(201).json(savedNote);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Notes (for logged-in user)
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(notes);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Single Note
exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ msg: "Note not found" });
    }

    // Check ownership
    if (note.user.toString() !== req.user) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    res.json(note);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Note
exports.updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    let note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ msg: "Note not found" });
    }

    if (note.user.toString() !== req.user) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    note.title = title || note.title;
    note.content = content || note.content;

    const updatedNote = await note.save();
    res.json(updatedNote);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Note
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ msg: "Note not found" });
    }

    if (note.user.toString() !== req.user) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    await note.deleteOne();
    res.json({ msg: "Note removed" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};