import { Pool } from 'pg';
import { INotificationRepository } from '../../domain/repositories/INotificationRepository';
import { Notification } from '../../domain/entities/Notification';

export class PgNotificationRepository implements INotificationRepository {
  constructor(private pool: Pool) {}

  async create(notif: Omit<Notification, 'id' | 'createdAt'>): Promise<Notification> {
    const result = await this.pool.query(
      'INSERT INTO notifications (user_id, message, read) VALUES ($1, $2, $3) RETURNING *',
      [notif.userId, notif.message, notif.read]
    );
    return this.mapRow(result.rows[0]);
  }

  async findByUserId(userId: string): Promise<Notification[]> {
    const result = await this.pool.query(
      'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows.map(this.mapRow);
  }

  async markAsRead(id: string): Promise<Notification> {
    const result = await this.pool.query(
      'UPDATE notifications SET read = true WHERE id = $1 RETURNING *',
      [id]
    );
    return this.mapRow(result.rows[0]);
  }

  private mapRow(row: any): Notification {
    return {
      id: row.id,
      userId: row.user_id,
      message: row.message,
      read: row.read,
      createdAt: row.created_at
    };
  }
}
