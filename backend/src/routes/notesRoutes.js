import express from 'express';
import { createNote, deleteNote, getAllNotes, getOneNote, updateNote } from '../controllers/notesController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.get('/',auth, getAllNotes);

router.get('/:id', auth,getOneNote);

router.post('/',auth,createNote);

router.put('/:id',auth, updateNote);

router.delete('/:id',auth,deleteNote);

export default router;
