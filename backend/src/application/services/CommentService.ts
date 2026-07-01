import { ICommentRepository } from '../../domain/repositories/ICommentRepository';
import { Comment } from '../../domain/entities/Comment';

export class CommentService {
  constructor(private commentRepo: ICommentRepository) {}

  async create(userId: string, postId: string, content: string): Promise<Comment> {
    return this.commentRepo.create({ userId, postId, content });
  }

  async getByPostId(postId: string): Promise<Comment[]> {
    return this.commentRepo.findByPostId(postId);
  }

  async delete(id: string, userId: string): Promise<void> {
    const comment = await this.commentRepo.findById(id);
    if (!comment || comment.userId !== userId) {
      throw new Error('Unauthorized');
    }
    return this.commentRepo.delete(id);
  }
}
