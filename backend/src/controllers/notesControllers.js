import Note from "../models/Note.js"

export const  getNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({createdAt: -1})
        res.status(200).json(notes)
    }
    catch (err) {
        res.status(500).json("Internal server error")
        console.log(err)
    }
}

export const getNoteByID = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id)
        if (!note) {res.status(404).json({message: "Note not found"})}
        res.status(200).json(note)
    }
    catch (err) {
        res.status(500).json("Internal server error")
        console.log(err)
    }
}

export const createNote = async (req, res) => {
    try {
        const {title, content} = req.body
        const newNote = new Note({title, content})

        await newNote.save()
        res.status(201).json(newNote)
        console.log("New note created")
    }
    catch (err) {
        res.status(500).json("Internal server error")
        console.log("Internal Server Error: ", err)
    }
}

export const updateNote = async (req, res) => {
    try {
        const {title, content} = req.body
        const noteId = req.params.id

        const updatedNote = await Note.findByIdAndUpdate(noteId, {title, content}, {new: true})
        if (!updatedNote) {res.status(404).json({message: "Note not found"})}

        res.status(200).json(updatedNote)
    }
    catch (err) {
        res.status(500).json("Internal server error")
        console.log("Internal Server Error: ", err)
    }
}

export const deleteNote = async (req, res) => {
    try {
        const noteId = req.params.id
        const deleteNote = await Note.findByIdAndDelete(noteId)
        if (!deleteNote) {res.status(404).json({message: "Note not found"})}
        res.status(200).json({message: "Note deleted"})
    }
    catch (err) {
        res.status(500).json("Internal server error")
        console.log("Internal Server Error: ", err)
    }
}