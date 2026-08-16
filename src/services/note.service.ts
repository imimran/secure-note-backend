import { NoteRepository } from '../repositories/note.repository';
import { ApiError } from '../utils/api-error';
import { Role } from '../constants/roles';

export class NoteService {
  private noteRepo = new NoteRepository();

  async createNote(userId: string, data: { title: string; content: string }) {
    return await this.noteRepo.create({ ...data, owner: userId as any });
  }

  async getNotes(user: { userId: string; role: Role }, page: number, limit: number) {
    if (user.role === Role.ADMIN) {
      return await this.noteRepo.findAllPaginated(page, limit);
    }
    return await this.noteRepo.findByOwnerPaginated(user.userId, page, limit);
  }

  async getNoteById(noteId: string, user: { userId: string; role: Role }) {
    const note = await this.noteRepo.findById(noteId);
    if (!note) throw new ApiError(404, 'Note not found');

    if (user.role !== Role.ADMIN && note.owner.toString() !== user.userId) {
      throw new ApiError(403, 'Forbidden: Access denied to this note');
    }

    return note;
  }

  async updateNote(noteId: string, userId: string, data: { title?: string; content?: string }) {
    const note = await this.noteRepo.findById(noteId);
    if (!note) throw new ApiError(404, 'Note not found');

    if (note.owner.toString() !== userId) {
      throw new ApiError(403, 'Forbidden: You can only update your own notes');
    }

    return await this.noteRepo.updateById(noteId, data);
  }

  async deleteNote(noteId: string, userId: string) {
    const note = await this.noteRepo.findById(noteId);
    if (!note) throw new ApiError(404, 'Note not found');

    if (note.owner.toString() !== userId) {
      throw new ApiError(403, 'Forbidden: You can only delete your own notes');
    }

    return await this.noteRepo.deleteById(noteId);
  }
}