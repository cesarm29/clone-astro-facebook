import { Pool } from 'pg';
import { ICommentRepository } from '../../domain/repositories/ICommentRepository';
import { Comment } from '../../domain/entities/Comment';

export class PgCommentRepository implements ICommentRepository {
  constructor(private pool: Pool) {}

  async create(comment: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment> {
    const result = await this.pool.query(
      'INSERT INTO comments (post_id, user_id, content) VALUES ($1, $2, $3) RETURNING *',
      [comment.postId, comment.userId, comment.content]
    );
    return this.mapRow(result.rows[0]);
  }

  async findByPostId(postId: string): Promise<Comment[]> {
    const result = await this.pool.query(
      'SELECT * FROM comments WHERE post_id = $1 ORDER BY created_at ASC',
      [postId]
    );
    return result.rows.map(this.mapRow);
  }

  async findById(id: string): Promise<Comment | null> {
    const result = await this.pool.query('SELECT * FROM comments WHERE id = $1', [id]);
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async delete(id: string): Promise<void> {
    await this.pool.query('DELETE FROM comments WHERE id = $1', [id]);
  }

  private mapRow(row: any): Comment {
    return {
      id: row.id,
      postId: row.post_id,
      userId: row.user_id,
      content: row.content,
      createdAt: row.created_at
    };
  }
}
