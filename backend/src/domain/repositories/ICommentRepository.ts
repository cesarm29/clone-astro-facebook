import { Comment } from '../entities/Comment';

export interface ICommentRepository {
  create(comment: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment>;
  findByPostId(postId: string): Promise<Comment[]>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Comment | null>;
}
