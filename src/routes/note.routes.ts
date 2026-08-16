import { Router } from 'express';
import { createNote, getNotes, getNoteById, updateNote, deleteNote } from '../controllers/note.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createNoteSchema, updateNoteSchema, noteIdParamSchema } from '../schemas/note.schema';

const router = Router();

router.use(authenticate);

router.post('/', validate(createNoteSchema), createNote);
router.get('/', getNotes);
router.get('/:id', validate(noteIdParamSchema), getNoteById);
router.put('/:id', validate(updateNoteSchema), updateNote);
router.delete('/:id', validate(noteIdParamSchema), deleteNote);

export default router;