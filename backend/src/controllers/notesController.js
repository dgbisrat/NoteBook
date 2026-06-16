import { deleteModel } from "mongoose";
import Note from "../models/Note.js";

export const getAllNotes = async (_,res) => {

    try {
       
        const notes = await Note.find().sort({createdAt: -1});
        res.status(200).json(notes);
    

    } catch (error) {
       console.error('Error at getAllNotes controller', error);
       res.status(500).json({
        message: "Internal Server Error!!"
       })
    }
   
    
}

export const getOneNote = async (req,res) => {
    try {
        const id = req.params.id;

        const note = await Note.findById(id);

        if(!note ){
            return res.status(404).json({
                message:"Note not found !!!"
            })
        }

        res.status(200).json(note);
    } catch (error) {
        console.error('Error in getOneNote controller ' , error);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const createNote = async (req,res) => {
    try {
        const {title, content} = req.body;
        

        if(!title ||  !content){
            return res.status(400).json({
                message: "Both fields are required"
            });
        }

        const newNote = new Note({
            title:title,
            content: content
        });

        await newNote.save();
        res.status(201).json({
            success:true,
            message: "note created successfully",
            newNote
        })

    } catch (error) {

       console.error("Error at createNote controller ", error);

       res.status(500).json({
        message:"Internal Server Error"
       })
       
}
}

    export const updateNote =  async (req,res) => {
    try {

        // take the user id
        const id = req.params.id;

        // take what he provided
        const {title, content} = req.body;
        

        // update the thing using the id and what the user provides and at the end new to get the edited value 
        const updateNote = await Note.findByIdAndUpdate(id, {
            title,
            content
        }, {new: true});

        if(!updateNote) return res.status(404).json({message:"Note not found."});

        // send something to user because the thing is updated successfully
        res.status(200).json({
            message: "Note updated successfully!!",
            updatedNote: updateNote
        })
        
    } catch (error) {
        console.error("Error at updateNote controller ", error);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
    }

export const deleteNote = async (req,res) => {
    try {
        const id = req.params.id;
    
        const deleteNote = await Note.findByIdAndDelete(id);

        if(!deleteNote) return res.status(404).json({message:"Note not found!!"});

        res.status(200).json({
            message:"note deleted successfully",
            deleteNote
        });


    } catch (error) {
        console.error("Error at deleteNote controller ", error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}