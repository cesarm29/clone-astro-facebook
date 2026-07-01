import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { User } from '../../domain/entities/User';

export class UserService {
  constructor(private userRepo: IUserRepository) {}

  async getById(id: string): Promise<Omit<User, 'password'> | null> {
    const user = await this.userRepo.findById(id);
    if (!user) return null;
    const { password, ...safe } = user;
    return safe;
  }

  async updateProfile(id: string, data: { name?: string; bio?: string; avatar?: string; coverPhoto?: string }): Promise<Omit<User, 'password'>> {
    const user = await this.userRepo.update(id, data);
    const { password, ...safe } = user;
    return safe;
  }

  async search(query: string): Promise<Omit<User, 'password'>[]> {
    const users = await this.userRepo.search(query);
    return users.map(({ password, ...u }) => u);
  }
}
