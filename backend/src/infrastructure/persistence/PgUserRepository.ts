import { Pool } from 'pg';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { User } from '../../domain/entities/User';

export class PgUserRepository implements IUserRepository {
  constructor(private pool: Pool) {}

  async create(user: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const result = await this.pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *',
      [user.name, user.email, user.password]
    );
    return result.rows[0];
  }

  async findByEmail(email: string): Promise<User | null> {
    const result = await this.pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  }

  async findById(id: string): Promise<User | null> {
    const result = await this.pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    const fields = Object.keys(data).filter(k => k !== 'id' && k !== 'createdAt');
    const setClauses = fields.map((f, i) => `${f} = $${i + 2}`);
    const values = fields.map(f => (data as any)[f]);
    const result = await this.pool.query(
      `UPDATE users SET ${setClauses.join(', ')} WHERE id = $1 RETURNING *`,
      [id, ...values]
    );
    return result.rows[0];
  }

  async search(query: string): Promise<User[]> {
    const result = await this.pool.query(
      'SELECT * FROM users WHERE name ILIKE $1 OR email ILIKE $1',
      [`%${query}%`]
    );
    return result.rows;
  }
}
