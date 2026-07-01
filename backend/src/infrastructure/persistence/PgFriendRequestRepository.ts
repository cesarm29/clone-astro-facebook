import { Pool } from 'pg';
import { IFriendRequestRepository } from '../../domain/repositories/IFriendRequestRepository';
import { FriendRequest, FriendRequestStatus } from '../../domain/entities/FriendRequest';

export class PgFriendRequestRepository implements IFriendRequestRepository {
  constructor(private pool: Pool) {}

  async create(senderId: string, receiverId: string): Promise<FriendRequest> {
    const result = await this.pool.query(
      'INSERT INTO friend_requests (sender_id, receiver_id, status) VALUES ($1, $2, $3) RETURNING *',
      [senderId, receiverId, FriendRequestStatus.PENDING]
    );
    return this.mapRow(result.rows[0]);
  }

  async findByUsers(userId1: string, userId2: string): Promise<FriendRequest | null> {
    const result = await this.pool.query(
      'SELECT * FROM friend_requests WHERE (sender_id = $1 AND receiver_id = $2) OR (sender_id = $2 AND receiver_id = $1)',
      [userId1, userId2]
    );
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async findByReceiverId(receiverId: string): Promise<FriendRequest[]> {
    const result = await this.pool.query(
      'SELECT * FROM friend_requests WHERE receiver_id = $1 AND status = $2 ORDER BY created_at DESC',
      [receiverId, FriendRequestStatus.PENDING]
    );
    return result.rows.map(this.mapRow);
  }

  async findBySenderId(senderId: string): Promise<FriendRequest[]> {
    const result = await this.pool.query(
      'SELECT * FROM friend_requests WHERE sender_id = $1 ORDER BY created_at DESC',
      [senderId]
    );
    return result.rows.map(this.mapRow);
  }

  async updateStatus(id: string, status: FriendRequestStatus): Promise<FriendRequest> {
    const result = await this.pool.query(
      'UPDATE friend_requests SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    return this.mapRow(result.rows[0]);
  }

  async findFriends(userId: string): Promise<string[]> {
    const result = await this.pool.query(
      `SELECT sender_id, receiver_id FROM friend_requests
       WHERE (sender_id = $1 OR receiver_id = $1) AND status = $2`,
      [userId, FriendRequestStatus.ACCEPTED]
    );
    return result.rows.map((r: any) => r.sender_id === userId ? r.receiver_id : r.sender_id);
  }

  private mapRow(row: any): FriendRequest {
    return {
      id: row.id,
      senderId: row.sender_id,
      receiverId: row.receiver_id,
      status: row.status as FriendRequestStatus,
      createdAt: row.created_at
    };
  }
}
