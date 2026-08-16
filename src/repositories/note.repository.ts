import { NoteModel, INote } from '../models/note.model';

export class NoteRepository {
  async create(data: Partial<INote>): Promise<INote> {
    return await NoteModel.create(data);
  }

  async findById(id: string): Promise<INote | null> {
    return await NoteModel.findById(id).exec();
  }

  async findByOwnerPaginated(ownerId: string, page: number, limit: number): Promise<{ notes: INote[]; total: number }> {
    const skip = (page - 1) * limit;
    const filter = { owner: ownerId };
    const [notes, total] = await Promise.all([
      NoteModel.find(filter).skip(skip).limit(limit).sort({ _id: -1 }).exec(),
      NoteModel.countDocuments(filter)
    ]);
    return { notes, total };
  }

  async findAllPaginated(page: number, limit: number): Promise<{ notes: INote[]; total: number }> {
    const skip = (page - 1) * limit;
    const [notes, total] = await Promise.all([
      NoteModel.find().skip(skip).limit(limit).sort({ _id: -1 }).exec(),
      NoteModel.countDocuments()
    ]);
    return { notes, total };
  }

  async updateById(id: string, updateData: Partial<INote>): Promise<INote | null> {
    return await NoteModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  async deleteById(id: string): Promise<INote | null> {
    return await NoteModel.findByIdAndDelete(id).exec();
  }
}