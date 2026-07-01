import { Pool } from 'pg';
import { IPostRepository } from '../../domain/repositories/IPostRepository';
import { Post } from '../../domain/entities/Post';

export class PgPostRepository implements IPostRepository {
  constructor(private pool: Pool) {}

  async create(post: Omit<Post, 'id' | 'createdAt'>): Promise<Post> {
    const result = await this.pool.query(
      'INSERT INTO posts (user_id, content, image_url) VALUES ($1, $2, $3) RETURNING *',
      [post.userId, post.content, post.imageUrl || null]
    );
    return this.mapRow(result.rows[0]);
  }

  async findById(id: string): Promise<Post | null> {
    const result = await this.pool.query('SELECT * FROM posts WHERE id = $1', [id]);
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async findByUserId(userId: string): Promise<Post[]> {
    const result = await this.pool.query(
      'SELECT * FROM posts WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows.map(this.mapRow);
  }

  async getFeed(userIds: string[]): Promise<Post[]> {
    if (userIds.length === 0) return [];
    const placeholders = userIds.map((_, i) => `$${i + 1}`).join(',');
    const result = await this.pool.query(
      `SELECT * FROM posts WHERE user_id IN (${placeholders}) ORDER BY created_at DESC LIMIT 50`,
      userIds
    );
    return result.rows.map(this.mapRow);
  }

  async delete(id: string): Promise<void> {
    await this.pool.query('DELETE FROM posts WHERE id = $1', [id]);
  }

  private mapRow(row: any): Post {
    return {
      id: row.id,
      userId: row.user_id,
      content: row.content,
      imageUrl: row.image_url,
      createdAt: row.created_at
    };
  }
}
