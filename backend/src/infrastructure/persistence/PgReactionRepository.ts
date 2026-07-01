import { Pool } from 'pg';
import { IReactionRepository } from '../../domain/repositories/IReactionRepository';
import { Reaction, ReactionType } from '../../domain/entities/Reaction';

export class PgReactionRepository implements IReactionRepository {
  constructor(private pool: Pool) {}

  async toggle(userId: string, postId: string, type: ReactionType): Promise<Reaction | null> {
    const existing = await this.findByUserAndPost(userId, postId);
    if (existing) {
      if (existing.type === type) {
        await this.pool.query(
          'DELETE FROM reactions WHERE user_id = $1 AND post_id = $2',
          [userId, postId]
        );
        return null;
      }
      const result = await this.pool.query(
        'UPDATE reactions SET type = $1 WHERE user_id = $2 AND post_id = $3 RETURNING *',
        [type, userId, postId]
      );
      return this.mapRow(result.rows[0]);
    }
    const result = await this.pool.query(
      'INSERT INTO reactions (user_id, post_id, type) VALUES ($1, $2, $3) RETURNING *',
      [userId, postId, type]
    );
    return this.mapRow(result.rows[0]);
  }

  async findByPostId(postId: string): Promise<Reaction[]> {
    const result = await this.pool.query(
      'SELECT * FROM reactions WHERE post_id = $1',
      [postId]
    );
    return result.rows.map(this.mapRow);
  }

  async findByUserAndPost(userId: string, postId: string): Promise<Reaction | null> {
    const result = await this.pool.query(
      'SELECT * FROM reactions WHERE user_id = $1 AND post_id = $2',
      [userId, postId]
    );
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  private mapRow(row: any): Reaction {
    return {
      id: row.id,
      postId: row.post_id,
      userId: row.user_id,
      type: row.type as ReactionType,
      createdAt: row.created_at
    };
  }
}
