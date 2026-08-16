import { Request, Response, NextFunction } from 'express';
import { NoteService } from '../services/note.service';
import { ApiResponse } from '../utils/api-response';

const noteService = new NoteService();

export const createNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await noteService.createNote(req.user!.userId, req.body);
    res.status(201).json(ApiResponse.success(note, 'Note created successfully'));
  } catch (error) {
    next(error);
  }
};

export const getNotes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const { notes, total } = await noteService.getNotes(req.user!, page, limit);
    res.status(200).json(ApiResponse.paginated(notes, total, page, limit));
  } catch (error) {
    next(error);
  }
};

export const getNoteById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await noteService.getNoteById(req.params.id, req.user!);
    res.status(200).json(ApiResponse.success(note));
  } catch (error) {
    next(error);
  }
};

export const updateNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await noteService.updateNote(req.params.id, req.user!.userId, req.body);
    res.status(200).json(ApiResponse.success(note, 'Note updated successfully'));
  } catch (error) {
    next(error);
  }
};

export const deleteNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await noteService.deleteNote(req.params.id, req.user!.userId);
    res.status(200).json(ApiResponse.success(null, 'Note deleted successfully'));
  } catch (error) {
    next(error);
  }
};